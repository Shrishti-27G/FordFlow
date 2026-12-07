
package com.deloitte.ford.controller;

import com.deloitte.ford.model.Meeting;
import com.deloitte.ford.service.MeetingService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/meetings")
public class MeetingController {

    private final MeetingService meetingService;

    public MeetingController(MeetingService meetingService) {
        this.meetingService = meetingService;
    }

    @PostMapping("/generate-mom")
    public String generateMoM(@RequestBody Meeting meeting) {
        return meetingService.generateMoM(meeting);
    }

    @PostMapping("/download-mom")
    public ResponseEntity<byte[]> downloadMoM(
            @RequestBody Meeting meeting) {

        String momContent = meetingService.generateMoM(meeting);

        byte[] fileContent = momContent.getBytes(
                java.nio.charset.StandardCharsets.UTF_8);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"Ford_Meeting_MoM.txt\"")
                .contentType(MediaType.TEXT_PLAIN)
                .body(fileContent);
    }
}
