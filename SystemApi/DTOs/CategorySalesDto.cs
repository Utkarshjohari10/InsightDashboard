
namespace SystemApi.DTOs;

public class CategorySalesDto
{
    public string Category { get; set; } = string.Empty;

    public decimal Revenue { get; set; }

    public int Orders { get; set; }
}
