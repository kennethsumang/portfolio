"use client"

import { Stack, Timeline, Title, Text, List } from "@mantine/core";
import { IconBriefcaseFilled, IconSchool } from '@tabler/icons-react';
import React from "react";

const HistorySection: React.FC = function () {
  return (
    <Stack>
      <Title order={2} id="history">History</Title>
      <Timeline bulletSize={24} lineWidth={2} active={0}>
        <Timeline.Item bullet={<IconBriefcaseFilled size={12} />} title="Accenture">
          <Text size="sm" fw={600}>Technology Architecture Senior Analyst</Text>
          <Text size="xs" mt={4}>2023 - Present</Text>

          <Text size="sm" fw={600} mt="sm">Enterprise Document Generation System</Text>
          <Text size="sm">SAP SuccessFactors, SAPUI5, React, Express, jQuery</Text>
          <List mt={4}>
            <List.Item>Led the migration of critical modules from React to SAPUI5, cutting load times by approximately 50%.</List.Item>
            <List.Item>Served as the subject-matter expert for a critical component, leading knowledge transfer sessions and guiding other developers.</List.Item>
            <List.Item>Built and maintained Playwright end-to-end tests for critical components, improving release reliability and reducing defects in staging and production.</List.Item>
            <List.Item>Reviewed code and coached developers on maintainability, software quality, and architectural consistency.</List.Item>
          </List>

          <Text size="sm" fw={600} mt="sm">AI-Powered Technology Architecture Tool</Text>
          <Text size="sm">Next.js, React, Express, Azure OpenAI</Text>
          <List mt={4}>
            <List.Item>Contributed to architecture discussions and recommended database schema designs.</List.Item>
            <List.Item>Led Express.js backend development and defined coding standards for the team.</List.Item>
            <List.Item>Worked with the design team to turn UI/UX designs into application interfaces.</List.Item>
            <List.Item>Mentored a junior developer throughout development and shared engineering best practices.</List.Item>
          </List>
        </Timeline.Item>

        <Timeline.Item bullet={<IconBriefcaseFilled size={12} />} title="Cafe24 Philippines">
          <Text size="sm" fw={600}>Senior Web Developer</Text>
          <Text size="xs" mt={4}>2021 - 2023</Text>
          <List mt={4}>
            <List.Item>Led development of HR, payroll, workforce scheduling, and internal management systems.</List.Item>
            <List.Item>Designed scalable full-stack applications with Laravel, Vue.js, React, and MySQL.</List.Item>
            <List.Item>Planned deployments and oversaw production releases with minimal downtime.</List.Item>
            <List.Item>Mentored three junior developers through code reviews and hands-on guidance.</List.Item>
          </List>

          <Text size="sm" fw={600} mt="sm">Web Developer</Text>
          <Text size="xs" mt={4}>2018 - 2021</Text>
          <List mt={4}>
            <List.Item>Built e-commerce features including customer rewards, shipping eligibility tools, and analytics dashboards.</List.Item>
            <List.Item>Improved application performance with Redis caching and asynchronous background jobs.</List.Item>
            <List.Item>Built reusable Composer packages to modernize legacy applications and enable secure single sign-on (SSO).</List.Item>
            <List.Item>Integrated OAuth 2.0 APIs and internal automation platforms to extend application functionality and streamline workflows.</List.Item>
          </List>
        </Timeline.Item>

        <Timeline.Item bullet={<IconBriefcaseFilled size={12} />} title="Curo Teknika Inc.">
          <Text size="sm" fw={600}>Application Developer Intern</Text>
          <Text size="xs" mt={4}>2017</Text>
          <List mt={4}>
            <List.Item>Developed time-tracking and payroll systems with Zend Framework and MySQL.</List.Item>
            <List.Item>Implemented attendance processing and salary calculations.</List.Item>
          </List>
        </Timeline.Item>

        <Timeline.Item bullet={<IconSchool size={12} />} title="Polytechnic University of the Philippines">
          <Text>Bachelor of Science in Computer Science</Text>
          <Text size="xs" mt={4}>2014 - 2018</Text>
        </Timeline.Item>
      </Timeline>
    </Stack>
  );
}

export default HistorySection;
