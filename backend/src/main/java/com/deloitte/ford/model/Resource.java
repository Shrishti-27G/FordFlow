
package com.deloitte.ford.model;

public class Resource {

    private Long id;
    private String employeeName;
    private String email;
    private String role;

    public Resource() {
    }

    public Resource(Long id, String employeeName,
                    String email, String role) {
        this.id = id;
        this.employeeName = employeeName;
        this.email = email;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
