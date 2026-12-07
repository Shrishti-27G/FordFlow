package com.deloitte.ford.model;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class Meeting {

    private Long id;

    private String meetingTitle;

    private LocalDate meetingDate;

    private List<String> attendees;

    private List<String> discussionPoints;

    private List<String> decisions;

    private List<ActionItem> actionItems;

    private String nextSteps;

    // Default constructor
    public Meeting() {
        this.attendees = new ArrayList<>();
        this.discussionPoints = new ArrayList<>();
        this.decisions = new ArrayList<>();
        this.actionItems = new ArrayList<>();
    }

    // Parameterized constructor
    public Meeting(
            Long id,
            String meetingTitle,
            LocalDate meetingDate,
            List<String> attendees,
            List<String> discussionPoints,
            List<String> decisions,
            List<ActionItem> actionItems,
            String nextSteps) {

        this.id = id;
        this.meetingTitle = meetingTitle;
        this.meetingDate = meetingDate;
        this.attendees = attendees;
        this.discussionPoints = discussionPoints;
        this.decisions = decisions;
        this.actionItems = actionItems;
        this.nextSteps = nextSteps;
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMeetingTitle() {
        return meetingTitle;
    }

    public void setMeetingTitle(String meetingTitle) {
        this.meetingTitle = meetingTitle;
    }

    public LocalDate getMeetingDate() {
        return meetingDate;
    }

    public void setMeetingDate(LocalDate meetingDate) {
        this.meetingDate = meetingDate;
    }

    public List<String> getAttendees() {
        return attendees;
    }

    public void setAttendees(List<String> attendees) {
        this.attendees = attendees;
    }

    public List<String> getDiscussionPoints() {
        return discussionPoints;
    }

    public void setDiscussionPoints(List<String> discussionPoints) {
        this.discussionPoints = discussionPoints;
    }

    public List<String> getDecisions() {
        return decisions;
    }

    public void setDecisions(List<String> decisions) {
        this.decisions = decisions;
    }

    public List<ActionItem> getActionItems() {
        return actionItems;
    }

    public void setActionItems(List<ActionItem> actionItems) {
        this.actionItems = actionItems;
    }

    public String getNextSteps() {
        return nextSteps;
    }

    public void setNextSteps(String nextSteps) {
        this.nextSteps = nextSteps;
    }
}