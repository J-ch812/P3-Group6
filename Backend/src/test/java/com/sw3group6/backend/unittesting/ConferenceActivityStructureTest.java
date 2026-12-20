package com.sw3group6.backend.unittesting;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.repository.ConferenceJsonData;
import com.sw3group6.backend.program.ProgramSchedule;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.ObjectMapper;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class ConferenceActivityStructureTest {

    @Test
    void conferenceActivitiesAreStoredOnlyUnderSessionsAndHaveUniqueIds() {
        // Maven can run from the repository root or from the Backend module directory.
        Path jsonPath = Path.of("Backend", "Json", "Conference.json");
        if (!Files.exists(jsonPath)) {
            jsonPath = Path.of("Json", "Conference.json");
        }

        ObjectMapper mapper = new ObjectMapper();
        ConferenceJsonData data = mapper.readValue(jsonPath.toFile(), ConferenceJsonData.class);
        ProgramSchedule program = data.getConference().getProgramSchedule();
        List<Activity> activities = program.flattenSessionActivities();

        // The former top-level list must not return alongside the session-owned lists.
        Map<?, ?> root = mapper.readValue(jsonPath.toFile(), Map.class);
        Map<?, ?> conference = (Map<?, ?>) root.get("conference");
        Map<?, ?> programJson = (Map<?, ?>) conference.get("programSchedule");
        assertFalse(programJson.containsKey("activity"));

        // Every stored conference activity must be found through its session exactly once.
        Set<Integer> activityIds = activities.stream()
                .map(Activity::getActivityId)
                .collect(Collectors.toCollection(HashSet::new));
        assertNotNull(program.getSession());
        assertFalse(activities.isEmpty());
        assertEquals(activities.size(), activityIds.size());
    }
}