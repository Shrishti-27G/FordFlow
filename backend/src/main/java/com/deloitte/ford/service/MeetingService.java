package com.deloitte.ford.service;

import com.deloitte.ford.model.ActionItem;
import com.deloitte.ford.model.Meeting;
import org.springframework.stereotype.Service;

@Service
public class MeetingService {

    public String generateMoM(Meeting meeting) {

        StringBuilder mom = new StringBuilder();

        mom.append("Subject: Minutes of Meeting - ")
                .append(meeting.getMeetingTitle()).append("\n\n");

        mom.append("Hi Team,\n\n");

        mom.append("Thank you for attending the meeting. ")
                .append("Please find below the summary of our discussion.\n\n");

        mom.append("MEETING DETAILS\n");
        mom.append("----------------------------------\n");
        mom.append("Meeting Title: ")
                .append(meeting.getMeetingTitle()).append("\n");
        mom.append("Meeting Date: ")
                .append(meeting.getMeetingDate()).append("\n\n");

        mom.append("ATTENDEES\n");
        for (String attendee : meeting.getAttendees()) {
            mom.append("- ").append(attendee).append("\n");
        }

        mom.append("\nDISCUSSION POINTS\n");
        for (String point : meeting.getDiscussionPoints()) {
            mom.append("- ").append(point).append("\n");
        }

        mom.append("\nKEY DECISIONS\n");
        for (String decision : meeting.getDecisions()) {
            mom.append("- ").append(decision).append("\n");
        }

        mom.append("\nACTION ITEMS\n");

        int count = 1;

        for (ActionItem action : meeting.getActionItems()) {

            mom.append(count++).append(". ")
                    .append(action.getDescription()).append("\n");

            mom.append("   Owner: ")
                    .append(action.getOwner()).append("\n");

            mom.append("   Due Date: ")
                    .append(action.getDueDate()).append("\n");

            mom.append("   Status: ")
                    .append(action.getStatus()).append("\n\n");
        }

        mom.append("\nNEXT STEPS\n");
        mom.append(meeting.getNextSteps()).append("\n\n");

        mom.append("Please review the above points and let me know ")
                .append("if any corrections are required.\n\n");

        mom.append("Best Regards,\n");
        mom.append("Project Team");

        return mom.toString();
    }

}