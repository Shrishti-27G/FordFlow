
package com.deloitte.ford.service;

import com.deloitte.ford.model.Resource;
import com.deloitte.ford.model.Sprint;
import com.deloitte.ford.model.UserStory;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SprintService {

    private final List<Resource> resources = new ArrayList<>();
    private final List<Sprint> sprints = new ArrayList<>();

    public SprintService() {
        loadDummyData();
    }

    private void loadDummyData() {

        // Create project resources
        Resource employee1 = new Resource(
                1L, "Employee 1",
                "employee1@example.com", "Developer");

        Resource employee2 = new Resource(
                2L, "Employee 2",
                "employee2@example.com", "Tester");

        Resource employee3 = new Resource(
                3L, "Employee 3",
                "employee3@example.com", "Backend Developer");

        resources.add(employee1);
        resources.add(employee2);
        resources.add(employee3);

        // Create user stories
        UserStory story1 = new UserStory(
                101L, "FORD-101",
                "Implement Login API",
                "Develop user authentication API",
                "Done", employee1, 5);

        UserStory story2 = new UserStory(
                102L, "FORD-102",
                "Create Dashboard UI",
                "Develop project dashboard interface",
                "In Progress", employee1, 8);

        UserStory story3 = new UserStory(
                103L, "FORD-103",
                "Test Login API",
                "Perform API testing",
                "Done", employee2, 3);

        UserStory story4 = new UserStory(
                104L, "FORD-104",
                "Database Integration",
                "Connect application with database",
                "To Do", employee3, 5);

        List<UserStory> stories = new ArrayList<>();
        stories.add(story1);
        stories.add(story2);
        stories.add(story3);
        stories.add(story4);

        // Create sprint
        Sprint sprint1 = new Sprint(
                1L,
                "Sprint 1",
                "Develop initial application features",
                LocalDate.of(2026, 12, 1),
                LocalDate.of(2026, 12, 14),
                stories
        );

        sprints.add(sprint1);
    }

    // Get all resources
    public List<Resource> getAllResources() {
        return resources;
    }

    // Get all sprints
    public List<Sprint> getAllSprints() {
        return sprints;
    }

    // Get sprint by ID
    public Sprint getSprintById(Long id) {
        return sprints.stream()
                .filter(sprint -> sprint.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    // Get completed user stories
    public List<UserStory> getCompletedStories(Long sprintId) {

        Sprint sprint = getSprintById(sprintId);

        if (sprint == null) {
            return new ArrayList<>();
        }

        return sprint.getUserStories().stream()
                .filter(story ->
                        "Done".equalsIgnoreCase(story.getStatus()))
                .collect(Collectors.toList());
    }
}
