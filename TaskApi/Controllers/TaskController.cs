using Microsoft.AspNetCore.Mvc;
using TaskApi.Models;
using TaskApi.Services;
using TaskApi.DTOs;

namespace TaskApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TaskController : ControllerBase
    {
        private readonly ITaskServices _taskService;

        public TaskController(ITaskServices taskService)
        {
            _taskService = taskService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TaskItem>>> GetAllTasks()
        {
            try
            {
                var tasks = await _taskService.GetAllAsync();
                return Ok(tasks);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TaskItem>> GetTask(int id)
        {
            try
            {
                if (id <= 0)
                    return BadRequest(new { message = "ID must be greater than zero" });

                var task = await _taskService.GetByIdAsync(id);
                if (task == null)
                    return NotFound(new { message = $"Task with ID {id} not found" });

                return Ok(task);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<ActionResult<TaskItem>> CreateTask([FromBody] CreateTaskDto createTaskDto)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var task = new TaskItem
                {
                    Title = createTaskDto.Title,
                    Description = createTaskDto.Description,
                    DueDate = createTaskDto.DueDate,
                    Status = createTaskDto.Status
                };

                var createdTask = await _taskService.CreateAsync(task);
                return CreatedAtAction(nameof(GetTask), new { id = createdTask.Id }, createdTask);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<TaskItem>> UpdateTask(int id, [FromBody] UpdateTaskDto updateTaskDto)
        {
            try
            {
                if (id <= 0)
                    return BadRequest(new { message = "ID must be greater than zero" });

                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var task = new TaskItem
                {
                    Id = id,
                    Title = updateTaskDto.Title,
                    Description = updateTaskDto.Description,
                    DueDate = updateTaskDto.DueDate,
                    Status = updateTaskDto.Status
                };

                var updatedTask = await _taskService.UpdateAsync(task);
                if (updatedTask == null)
                    return NotFound(new { message = $"Task with ID {id} not found" });

                return Ok(updatedTask);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteTask(int id)
        {
            try
            {
                if (id <= 0)
                    return BadRequest(new { message = "ID must be greater than zero" });

                var deleted = await _taskService.DeleteAsync(id);
                if (!deleted)
                    return NotFound(new { message = $"Task with ID {id} not found" });

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", error = ex.Message });
            }
        }
    }
}
