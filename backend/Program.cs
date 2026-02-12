// ============================================
// Program.cs - THE ENTRY POINT OF YOUR APP
// ============================================
// This is where your ASP.NET Core app starts.
// Think of it like index.js in Node.js or main() in other languages.

var builder = WebApplication.CreateBuilder(args);

// ============================================
// SERVICES REGISTRATION
// ============================================
// Here you register services that your app needs.
// Services are classes that do work (database, email, logging, etc.)

// This adds support for Controllers (API endpoints)
builder.Services.AddControllers();

// This adds Swagger - a tool to test your API in browser
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS - allows your React app to call this API
// Without this, browser blocks requests from localhost:3000 to localhost:5000
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// ============================================
// BUILD THE APP
// ============================================
var app = builder.Build();

// ============================================
// MIDDLEWARE PIPELINE
// ============================================
// Middleware = code that runs on every request
// Order matters! Requests flow top to bottom.

// Only show Swagger in development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable CORS
app.UseCors("AllowFrontend");

// Map controller routes (e.g., /api/hello)
app.MapControllers();

// ============================================
// START THE SERVER
// ============================================
app.Run();
