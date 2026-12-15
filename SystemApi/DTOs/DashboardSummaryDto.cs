
namespace SystemApi.DTOs;

public class DashboardSummaryDto
{
    public decimal TotalRevenue { get; set; }

    public int TotalOrders { get; set; }

    public int TotalCustomers { get; set; }

    public int TotalProducts { get; set; }

    public decimal AverageOrderValue { get; set; }
}
