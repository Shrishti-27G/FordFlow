
package com.deloitte.ford.controller;

import com.deloitte.ford.model.Sprint;
import com.deloitte.ford.model.Resource;
import com.deloitte.ford.model.UserStory;
import com.deloitte.ford.service.SprintService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SprintController {

    private final SprintService sprintService;

    public SprintController(SprintService sprintService) {
        this.sprintService = sprintService;
    }

    // Get all sprints
    @GetMapping("/sprints")
    public List<Sprint> getAllSprints() {
        return sprintService.getAllSprints();
    }

    // Get sprint by ID
    @GetMapping("/sprints/{id}")
    public Sprint getSprintById(@PathVariable Long id) {
        return sprintService.getSprintById(id);
    }

    // Get completed user stories
    @GetMapping("/sprints/{id}/completed")
    public List<UserStory> getCompletedStories(
            @PathVariable Long id) {
        return sprintService.getCompletedStories(id);
    }

    // Get all resources
    @GetMapping("/resources")
    public List<Resource> getAllResources() {
        return sprintService.getAllResources();
    }
}
