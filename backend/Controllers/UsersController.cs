using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Backend.Controllers;


[Authorize]
[ApiController]
[Route("api/users")]
public class UsersController : ControllerBase
{
    // example data
    private static List<User> Users =
    [
        new()
        {
            Id = 1,
            Username = "John",
            Email = "john@gmail.com"
        },

        new()
        {
            Id = 2,
            Username = "Mike",
            Email = "mike@gmail.com"
        }
    ];

    [HttpGet]
    public IActionResult Get()
    {
        // return every user for the dashboard and user management table
        return Ok(Users);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var user = Users.FirstOrDefault(x => x.Id == id);

        if (user == null)
            return NotFound();

        // return the matching user when the id exists
        return Ok(user);
    }

    [HttpPost]
    public IActionResult Create(User user)
    {
        // generate the next id because this sample does not use a database
        user.Id = Users.Count == 0 ? 1 : Users.Max(x => x.Id) + 1;

        Users.Add(user);

        return CreatedAtAction(nameof(GetById), new { id = user.Id }, user);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, User user)
    {
        var existing =
            Users.FirstOrDefault(x => x.Id == id);

        if (existing == null)
            return NotFound();

        // update only the editable fields from the request body
        existing.Username = user.Username;

        existing.Email = user.Email;

        return Ok(existing);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var user = Users.FirstOrDefault(x => x.Id == id);

        if (user == null)
            return NotFound();

        // remove the user from the in-memory list
        Users.Remove(user);

        return Ok();
    }
}
