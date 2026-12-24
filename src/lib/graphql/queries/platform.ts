import { gql } from "@apollo/client";

const BANNER_FIELDS = `active level message linkLabel linkUrl endsAt updatedAt`;
const CHANGELOG_FIELDS = `id title body category audience isPublished publishedAt`;
const STORY_FIELDS = `id fullName role company courseId courseTitle courseSlug quote photoUrl linkedinUrl consentGiven isPublished isFeatured`;

export const GET_STATUS_BANNER = gql`
  query GetStatusBanner {
    getStatusBanner { ${BANNER_FIELDS} }
  }
`;

export const GET_ADMIN_STATUS_BANNER = gql`
  query AdminStatusBanner {
    adminStatusBanner { ${BANNER_FIELDS} }
  }
`;

export const GET_CHANGELOG = gql`
  query GetChangelog($limit: Int) {
    getChangelog(limit: $limit) { ${CHANGELOG_FIELDS} }
  }
`;

export const GET_ADMIN_CHANGELOG = gql`
  query AdminChangelog {
    adminChangelog { ${CHANGELOG_FIELDS} }
  }
`;

export const GET_SYSTEM_HEALTH = gql`
  query SystemHealth {
    systemHealth {
      database { status since }
      website { status since }
      lastCheckedAt
      errorsLastHour
      email
      whatsapp
      sentry
    }
  }
`;

export const GET_MY_COURSE_REVIEW = gql`
  query MyCourseReview($courseId: ID!) {
    myCourseReview(courseId: $courseId) { id rating comment status }
  }
`;

export const GET_ADMIN_COURSE_REVIEWS = gql`
  query AdminCourseReviews($status: String) {
    adminCourseReviews(status: $status) { id rating comment status studentName studentEmail courseTitle updatedAt }
  }
`;

export const GET_ADMIN_SUCCESS_STORIES = gql`
  query AdminSuccessStories {
    adminSuccessStories { ${STORY_FIELDS} }
  }
`;

export const GET_RECORDING_CAPTIONS = gql`
  query RecordingCaptions($recordingId: ID!) {
    recordingCaptions(recordingId: $recordingId)
  }
`;
