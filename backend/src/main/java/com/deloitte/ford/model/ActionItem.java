
package com.deloitte.ford.model;

import java.time.LocalDate;

public class ActionItem {

    private String description;
    private String owner;
    private LocalDate dueDate;
    private String status;

    public ActionItem() {
    }

    public ActionItem(String description, String owner,
                      LocalDate dueDate, String status) {
        this.description = description;
        this.owner = owner;
        this.dueDate = dueDate;
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
