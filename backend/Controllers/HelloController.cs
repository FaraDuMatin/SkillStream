// ============================================
// HelloController.cs - YOUR FIRST API ENDPOINT
// ============================================
// Controllers handle HTTP requests (GET, POST, PUT, DELETE)
// Each method in a controller = one API endpoint

using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

// [ApiController] = This class handles API requests
// [Route("api/[controller]")] = URL will be /api/hello (controller name minus "Controller")
[ApiController]
[Route("api/[controller]")]
public class HelloController : ControllerBase
{
    // ============================================
    // GET /api/hello
    // ============================================
    // [HttpGet] = This method responds to GET requests
    // Returns: { "message": "Hello from ASP.NET Core!", "timestamp": "..." }
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new 
        { 
            message = "Hello from ASP.NET Core!",
            timestamp = DateTime.UtcNow
        });
    }

    // ============================================
    // GET /api/hello/{name}
    // ============================================
    // Route parameters: /api/hello/John → name = "John"
    [HttpGet("{name}")]
    public IActionResult GetWithName(string name)
    {
        return Ok(new 
        { 
            message = $"Hello, {name}!",
            timestamp = DateTime.UtcNow
        });
    }

    // ============================================
    // POST /api/hello
    // ============================================
    // [FromBody] = Read JSON from request body
    // Example body: { "name": "John", "age": 25 }
    [HttpPost]
    public IActionResult Post([FromBody] GreetingRequest request)
    {
        return Ok(new 
        { 
            message = $"Hello, {request.Name}! You are {request.Age} years old.",
            timestamp = DateTime.UtcNow
        });
    }
}

// ============================================
// REQUEST MODEL
// ============================================
// This class defines what JSON the POST endpoint expects
// C# uses classes/records to define data shapes (like TypeScript interfaces)
public class GreetingRequest
{
    public string Name { get; set; } = "";
    public int Age { get; set; }
}
