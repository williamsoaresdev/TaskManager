using Microsoft.EntityFrameworkCore;
using TaskApi.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(o =>
{
    o.AddPolicy("ng", p => p
           .WithOrigins("http://localhost:4200")
           .AllowAnyHeader()
           .AllowAnyMethod());
});

builder.Services.AddDbContext<TaskDbContext>(
    o => o.UseInMemoryDatabase("TaskDb"));

builder.Services.AddScoped<TaskApi.Repositories.ITaskRepository, TaskApi.Repositories.TaskRepository>();
builder.Services.AddScoped<TaskApi.Services.ITaskServices, TaskApi.Services.TaskService>();

builder.Services.AddControllers();
builder.Services.AddOpenApi();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<TaskDbContext>();
    await context.Database.EnsureCreatedAsync();
}


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("ng");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
