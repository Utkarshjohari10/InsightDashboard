
using System.ComponentModel.DataAnnotations;

namespace SystemApi.DTOs;

public class RegisterRequest
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    [RegularExpression(
        @"\S.*",
        ErrorMessage = "Full name cannot be empty or whitespace.")]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [StringLength(254)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [StringLength(128, MinimumLength = 8)]
    [RegularExpression(
        @"^\S+$",
        ErrorMessage = "Password cannot contain whitespace.")]
    public string Password { get; set; } = string.Empty;
}
