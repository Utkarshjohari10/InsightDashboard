
using Microsoft.EntityFrameworkCore;
using SystemApi.Data;
using SystemApi.DTOs;

namespace SystemApi.Services;

public class DashboardService
{
    private readonly ApplicationDbContext _context;

    public DashboardService(ApplicationDbContext context)
    {
        _context = context;
    }

    private static (DateTime StartDate, DateTime EndDate) GetDateRange(
        DateTime? from,
        DateTime? to)
    {
        var today = DateTime.UtcNow.Date;

        var startDate = (from ?? today.AddDays(-29)).Date;
        var lastDate = (to ?? today).Date;

        if (startDate > lastDate)
        {
            throw new ArgumentException("Invalid date range.");
        }

        if ((lastDate - startDate).TotalDays > 365)
        {
            throw new ArgumentException(
                "Date range cannot exceed 366 days.");
        }

        return (startDate, lastDate.AddDays(1));
    }

    public async Task<DashboardSummaryDto> GetSummaryAsync(
        DateTime? from,
        DateTime? to)
    {
        var (startDate, endDate) = GetDateRange(from, to);

        var sales = _context.Sales
            .AsNoTracking()
            .Where(s =>
                s.SaleDate >= startDate &&
                s.SaleDate < endDate &&
                s.Status == "Completed");

        var revenue = await sales
            .SumAsync(s => (decimal?)s.Amount) ?? 0;

        var orders = await sales
            .Select(s => s.OrderNumber)
            .Distinct()
            .CountAsync();

        var customers = await _context.Customers
            .AsNoTracking()
            .CountAsync();

        var products = await _context.Products
            .AsNoTracking()
            .CountAsync();

        return new DashboardSummaryDto
        {
            TotalRevenue = revenue,
            TotalOrders = orders,
            TotalCustomers = customers,
            TotalProducts = products,
            AverageOrderValue = orders > 0
                ? revenue / orders
                : 0
        };
    }

    public async Task<List<RevenueTrendDto>> GetRevenueTrendAsync(
        DateTime? from,
        DateTime? to)
    {
        var (startDate, endDate) = GetDateRange(from, to);

        return await _context.Sales
            .AsNoTracking()
            .Where(s =>
                s.SaleDate >= startDate &&
                s.SaleDate < endDate &&
                s.Status == "Completed")
            .GroupBy(s => s.SaleDate.Date)
            .Select(group => new RevenueTrendDto
            {
                Date = group.Key,
                Revenue = group.Sum(s => s.Amount),
                Orders = group
                    .Select(s => s.OrderNumber)
                    .Distinct()
                    .Count()
            })
            .OrderBy(x => x.Date)
            .ToListAsync();
    }

    public async Task<List<CategorySalesDto>> GetCategorySalesAsync(
        DateTime? from,
        DateTime? to)
    {
        var (startDate, endDate) = GetDateRange(from, to);

        return await _context.Sales
            .AsNoTracking()
            .Where(s =>
                s.SaleDate >= startDate &&
                s.SaleDate < endDate &&
                s.Status == "Completed")
            .GroupBy(s => s.Category)
            .Select(group => new CategorySalesDto
            {
                Category = group.Key,
                Revenue = group.Sum(s => s.Amount),
                Orders = group
                    .Select(s => s.OrderNumber)
                    .Distinct()
                    .Count()
            })
            .OrderByDescending(x => x.Revenue)
            .ToListAsync();
    }
}
