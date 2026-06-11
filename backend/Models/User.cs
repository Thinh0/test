namespace Backend.Models;

using System.ComponentModel.DataAnnotations;

public class User
{
    // id is assigned by the UsersController when a new user is created
    public int Id { get; set; }

    [Required]
    public string Username { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
}
