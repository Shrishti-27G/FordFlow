
package com.deloitte.ford.model;

public class UserStory {

    private Long id;
    private String jiraId;
    private String title;
    private String description;
    private String status;
    private Resource assignedResource;
    private Integer storyPoints;

    public UserStory() {
    }

    public UserStory(Long id, String jiraId, String title,
                     String description, String status,
                     Resource assignedResource, Integer storyPoints) {
        this.id = id;
        this.jiraId = jiraId;
        this.title = title;
        this.description = description;
        this.status = status;
        this.assignedResource = assignedResource;
        this.storyPoints = storyPoints;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getJiraId() {
        return jiraId;
    }

    public void setJiraId(String jiraId) {
        this.jiraId = jiraId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Resource getAssignedResource() {
        return assignedResource;
    }

    public void setAssignedResource(Resource assignedResource) {
        this.assignedResource = assignedResource;
    }

    public Integer getStoryPoints() {
        return storyPoints;
    }

    public void setStoryPoints(Integer storyPoints) {
        this.storyPoints = storyPoints;
    }
}
