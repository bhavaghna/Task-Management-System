package com.example.taskmanager.service;

import java.util.List;
import org.springframework.stereotype.Service;

import com.example.taskmanager.entity.Task;
import com.example.taskmanager.repository.TaskRepository;

@Service
public class TaskService {

    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    public Task saveTask(Task task) {
        return repository.save(task);
    }

    public List<Task> getAllTasks() {
        return repository.findAll();
    }

    public Task getTaskById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Task updateTask(Long id, Task newTask) {
        Task task = repository.findById(id).orElse(null);

        if (task != null) {
            task.setTitle(newTask.getTitle());
            task.setDescription(newTask.getDescription());
            task.setCompleted(newTask.isCompleted());

            return repository.save(task);
        }

        return null;
    }

    public void deleteTask(Long id) {
        repository.deleteById(id);
    }
}