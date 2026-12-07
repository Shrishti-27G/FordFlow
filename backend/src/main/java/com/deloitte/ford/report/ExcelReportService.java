
package com.deloitte.ford.report;

import com.deloitte.ford.model.Resource;
import com.deloitte.ford.model.Sprint;
import com.deloitte.ford.model.UserStory;
import com.deloitte.ford.service.SprintService;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

@Service
public class ExcelReportService {

    private final SprintService sprintService;

    public ExcelReportService(SprintService sprintService) {
        this.sprintService = sprintService;
    }

    public byte[] generateSprintReport(Long sprintId)
            throws IOException {

        Sprint sprint = sprintService.getSprintById(sprintId);

        if (sprint == null) {
            throw new IllegalArgumentException("Sprint not found");
        }

        try (Workbook workbook = new XSSFWorkbook();
                ByteArrayOutputStream output = new ByteArrayOutputStream()) {

            // Create common header style FIRST
            CellStyle headerStyle = workbook.createCellStyle();

            Font headerFont = workbook.createFont();
            headerFont.setBold(true);

            headerStyle.setFont(headerFont);

            // Header background and alignment
            headerStyle.setFillForegroundColor(
                    IndexedColors.DARK_BLUE.getIndex());
            headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            headerFont.setColor(IndexedColors.WHITE.getIndex());
            headerStyle.setAlignment(HorizontalAlignment.CENTER);

            // Common cell border style
            CellStyle dataStyle = workbook.createCellStyle();

            dataStyle.setBorderTop(BorderStyle.THIN);
            dataStyle.setBorderBottom(BorderStyle.THIN);
            dataStyle.setBorderLeft(BorderStyle.THIN);
            dataStyle.setBorderRight(BorderStyle.THIN);

            // Done status style
            CellStyle doneStyle = workbook.createCellStyle();
            doneStyle.cloneStyleFrom(dataStyle);
            doneStyle.setFillForegroundColor(
                    IndexedColors.LIGHT_GREEN.getIndex());
            doneStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // In Progress status style
            CellStyle progressStyle = workbook.createCellStyle();
            progressStyle.cloneStyleFrom(dataStyle);
            progressStyle.setFillForegroundColor(
                    IndexedColors.LIGHT_YELLOW.getIndex());
            progressStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // To Do status style
            CellStyle todoStyle = workbook.createCellStyle();
            todoStyle.cloneStyleFrom(dataStyle);
            todoStyle.setFillForegroundColor(
                    IndexedColors.ROSE.getIndex());
            todoStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            // =====================================
            // SHEET 1: SPRINT SUMMARY
            // =====================================

            Sheet summarySheet = workbook.createSheet("Sprint Summary");

            int totalStories = sprint.getUserStories().size();

            long completedStories = sprint.getUserStories()
                    .stream()
                    .filter(story -> "Done".equalsIgnoreCase(story.getStatus()))
                    .count();

            long inProgressStories = sprint.getUserStories()
                    .stream()
                    .filter(story -> "In Progress".equalsIgnoreCase(story.getStatus()))
                    .count();

            long todoStories = sprint.getUserStories()
                    .stream()
                    .filter(story -> "To Do".equalsIgnoreCase(story.getStatus()))
                    .count();

            double completionPercentage = totalStories == 0
                    ? 0
                    : (completedStories * 100.0) / totalStories;

            Row titleRow = summarySheet.createRow(0);
            titleRow.createCell(0).setCellValue("SPRINT SUMMARY");

            String[][] summaryData = {
                    { "Sprint Name", sprint.getSprintName() },
                    { "Total User Stories", String.valueOf(totalStories) },
                    { "Completed Stories", String.valueOf(completedStories) },
                    { "In Progress Stories", String.valueOf(inProgressStories) },
                    { "To Do Stories", String.valueOf(todoStories) },
                    { "Completion Percentage",
                            String.format("%.2f%%", completionPercentage) }
            };

            for (int i = 0; i < summaryData.length; i++) {

                Row row = summarySheet.createRow(i + 2);

                row.createCell(0).setCellValue(summaryData[i][0]);
                row.createCell(1).setCellValue(summaryData[i][1]);
            }

            titleRow.getCell(0).setCellStyle(headerStyle);

            summarySheet.autoSizeColumn(0);
            summarySheet.autoSizeColumn(1);

            // =====================================
            // SHEET 2: RESOURCE SUMMARY
            // =====================================

            Sheet resourceSheet = workbook.createSheet("Resource Summary");

            Row resourceHeader = resourceSheet.createRow(0);

            String[] resourceHeaders = {
                    "Employee Name",
                    "Total Tasks",
                    "Completed Tasks",
                    "Pending Tasks"
            };

            for (int i = 0; i < resourceHeaders.length; i++) {

                Cell cell = resourceHeader.createCell(i);

                cell.setCellValue(resourceHeaders[i]);
                cell.setCellStyle(headerStyle);
            }

            int resourceRowIndex = 1;

            for (Resource resource : sprintService.getAllResources()) {

                long totalTasks = sprint.getUserStories()
                        .stream()
                        .filter(story -> story.getAssignedResource() != null)
                        .filter(story -> story.getAssignedResource().getId()
                                .equals(resource.getId()))
                        .count();

                long completedTasks = sprint.getUserStories()
                        .stream()
                        .filter(story -> story.getAssignedResource() != null)
                        .filter(story -> story.getAssignedResource().getId()
                                .equals(resource.getId()))
                        .filter(story -> "Done".equalsIgnoreCase(story.getStatus()))
                        .count();

                long pendingTasks = totalTasks - completedTasks;

                Row row = resourceSheet.createRow(resourceRowIndex++);

                row.createCell(0)
                        .setCellValue(resource.getEmployeeName());

                row.createCell(1)
                        .setCellValue(totalTasks);

                row.createCell(2)
                        .setCellValue(completedTasks);

                row.createCell(3)
                        .setCellValue(pendingTasks);
            }

            for (int i = 0; i < resourceHeaders.length; i++) {
                resourceSheet.autoSizeColumn(i);
            }

            // =====================================
            // SHEET 3: DETAILED SPRINT REPORT
            // =====================================

            Sheet sheet = workbook.createSheet("Sprint Report");

            Row sprintRow = sheet.createRow(0);

            sprintRow.createCell(0).setCellValue("Sprint Name");
            sprintRow.createCell(1).setCellValue(sprint.getSprintName());

            Row goalRow = sheet.createRow(1);

            goalRow.createCell(0).setCellValue("Sprint Goal");
            goalRow.createCell(1).setCellValue(sprint.getGoal());

            Row headerRow = sheet.createRow(3);

            String[] headers = {
                    "Employee Name",
                    "Email",
                    "Role",
                    "Jira ID",
                    "User Story",
                    "Status",
                    "Story Points"
            };

            for (int i = 0; i < headers.length; i++) {

                Cell cell = headerRow.createCell(i);

                cell.setCellValue(headers[i]);
                cell.setCellStyle(headerStyle);
            }

            int rowIndex = 4;

            for (UserStory story : sprint.getUserStories()) {

                Resource resource = story.getAssignedResource();

                Row row = sheet.createRow(rowIndex++);

                row.createCell(0).setCellValue(
                        resource != null
                                ? resource.getEmployeeName()
                                : "Unassigned");

                row.createCell(1).setCellValue(
                        resource != null
                                ? resource.getEmail()
                                : "");

                row.createCell(2).setCellValue(
                        resource != null
                                ? resource.getRole()
                                : "");

                row.createCell(3).setCellValue(story.getJiraId());

                row.createCell(4).setCellValue(story.getTitle());

                // Status cell with conditional formatting
                Cell statusCell = row.createCell(5);
                statusCell.setCellValue(story.getStatus());

                if ("Done".equalsIgnoreCase(story.getStatus())) {
                    statusCell.setCellStyle(doneStyle);
                } else if ("In Progress".equalsIgnoreCase(story.getStatus())) {
                    statusCell.setCellStyle(progressStyle);
                } else if ("To Do".equalsIgnoreCase(story.getStatus())) {
                    statusCell.setCellStyle(todoStyle);
                } else {
                    statusCell.setCellStyle(dataStyle);
                }

                // Apply borders to other cells
                // Apply borders safely to all cells
                for (int i = 0; i < 7; i++) {

                    Cell cell = row.getCell(i);

                    if (cell == null) {
                        cell = row.createCell(i);
                    }

                    if (i != 5) {
                        cell.setCellStyle(dataStyle);
                    }
                }

                row.createCell(6).setCellValue(
                        story.getStoryPoints() != null
                                ? story.getStoryPoints()
                                : 0);
            }

            for (int i = 0; i < headers.length; i++) {
                sheet.autoSizeColumn(i);
            }

            // Enable filters
            sheet.setAutoFilter(
                    new org.apache.poi.ss.util.CellRangeAddress(
                            3, rowIndex - 1, 0, 6));

            // Freeze the top 4 rows
            sheet.createFreezePane(0, 4);

            // Write Excel workbook
            workbook.write(output);

            return output.toByteArray();
        }
    }
}
