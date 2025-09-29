using System.ComponentModel.DataAnnotations;
using TaskApi.Models;

namespace TaskApi.DTOs
{
    public class CreateTaskDto
    {
        [Required(ErrorMessage = "Title is required")]
        [StringLength(200, ErrorMessage = "Title cannot exceed 200 characters")]
        public string Title { get; set; } = string.Empty;
        
        [StringLength(1000, ErrorMessage = "Description cannot exceed 1000 characters")]
        public string Description { get; set; } = string.Empty;
        
        public DateTime? DueDate { get; set; }
        public Models.TaskStatus Status { get; set; } = Models.TaskStatus.Pending;
    }
}