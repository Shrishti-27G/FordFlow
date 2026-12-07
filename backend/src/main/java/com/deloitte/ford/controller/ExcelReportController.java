
package com.deloitte.ford.controller;

import com.deloitte.ford.report.ExcelReportService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/reports")
public class ExcelReportController {

    private final ExcelReportService excelReportService;

    public ExcelReportController(
            ExcelReportService excelReportService) {
        this.excelReportService = excelReportService;
    }

    @GetMapping("/sprint/{sprintId}/excel")
    public ResponseEntity<byte[]> downloadSprintReport(
            @PathVariable Long sprintId) throws IOException {

        byte[] excelFile =
                excelReportService.generateSprintReport(sprintId);

        return ResponseEntity.ok()
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    "attachment; filename=sprint-report.xlsx"
                )
                .contentType(
                    MediaType.parseMediaType(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    )
                )
                .body(excelFile);
    }
}
