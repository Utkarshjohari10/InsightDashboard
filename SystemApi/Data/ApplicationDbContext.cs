
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using SystemApi.Models;

namespace SystemApi.Data;

public class ApplicationDbContext
    : IdentityDbContext<ApplicationUser>
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Sale> Sales => Set<Sale>();

    public DbSet<Product> Products => Set<Product>();

    public DbSet<Customer> Customers => Set<Customer>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // Sale configuration
        builder.Entity<Sale>(entity =>
        {
            entity.HasKey(s => s.Id);

            entity.Property(s => s.OrderNumber)
                .IsRequired()
                .HasMaxLength(50);

            entity.Property(s => s.ProductName)
                .IsRequired()
                .HasMaxLength(150);

            entity.Property(s => s.Category)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(s => s.Amount)
                .HasPrecision(18, 2);

            entity.Property(s => s.Status)
                .IsRequired()
                .HasMaxLength(30);

            entity.HasIndex(s => new { s.Status, s.SaleDate });

            entity.HasIndex(s => s.OrderNumber);
        });

        // Product configuration
        builder.Entity<Product>(entity =>
        {
            entity.HasKey(p => p.Id);

            entity.Property(p => p.Name)
                .IsRequired()
                .HasMaxLength(150);

            entity.Property(p => p.Category)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(p => p.Price)
                .HasPrecision(18, 2);

            entity.HasIndex(p => p.Category);
        });

        // Customer configuration
        builder.Entity<Customer>(entity =>
        {
            entity.HasKey(c => c.Id);

            entity.Property(c => c.FullName)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(c => c.Email)
                .IsRequired()
                .HasMaxLength(254);

            entity.HasIndex(c => c.Email);
        });
    }
}
