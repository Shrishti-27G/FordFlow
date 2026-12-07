
package com.deloitte.ford.model;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class Sprint {

    private Long id;
    private String sprintName;
    private String goal;
    private LocalDate startDate;
    private LocalDate endDate;
    private List<UserStory> userStories;

    public Sprint() {
        this.userStories = new ArrayList<>();
    }

    public Sprint(Long id, String sprintName, String goal,
                  LocalDate startDate, LocalDate endDate,
                  List<UserStory> userStories) {

        this.id = id;
        this.sprintName = sprintName;
        this.goal = goal;
        this.startDate = startDate;
        this.endDate = endDate;
        this.userStories = userStories;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSprintName() {
        return sprintName;
    }

    public void setSprintName(String sprintName) {
        this.sprintName = sprintName;
    }

    public String getGoal() {
        return goal;
    }

    public void setGoal(String goal) {
        this.goal = goal;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public List<UserStory> getUserStories() {
        return userStories;
    }

    public void setUserStories(List<UserStory> userStories) {
        this.userStories = userStories;
    }
}
