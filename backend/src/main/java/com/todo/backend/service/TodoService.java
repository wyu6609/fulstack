package com.todo.backend.service;

import com.todo.backend.model.Todo;
import com.todo.backend.repository.TodoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TodoService {

    private static final Logger log = LoggerFactory.getLogger(TodoService.class);

    private final TodoRepository repository;

    public TodoService(TodoRepository repository) {
        this.repository = repository;
    }

    public List<Todo> getAll() {
        log.debug("Fetching all todos");
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<Todo> getById(Long id) {
        log.debug("Fetching todo with id={}", id);
        return repository.findById(id);
    }

    public Todo create(Todo todo) {
        log.info("Creating todo: title='{}'", todo.getTitle());
        Todo saved = repository.save(todo);
        log.info("Created todo: id={}", saved.getId());
        return saved;
    }

    public Optional<Todo> update(Long id, Todo updates) {
        return repository.findById(id).map(existing -> {
            log.info("Updating todo id={}", id);
            existing.setTitle(updates.getTitle());
            existing.setDescription(updates.getDescription());
            existing.setCompleted(updates.isCompleted());
            return repository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (repository.existsById(id)) {
            log.info("Deleting todo id={}", id);
            repository.deleteById(id);
            return true;
        }
        log.warn("Todo not found for deletion: id={}", id);
        return false;
    }
}
