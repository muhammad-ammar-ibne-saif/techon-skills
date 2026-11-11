import { gql } from "@apollo/client";

const CHANGELOG_FIELDS = `id title body category audience isPublished publishedAt`;
const STORY_FIELDS = `id fullName role company courseId courseTitle courseSlug quote photoUrl linkedinUrl consentGiven isPublished isFeatured`;

export const SET_STATUS_BANNER = gql`
  mutation SetStatusBanner($input: StatusBannerInput!) {
    setStatusBanner(input: $input) { active level message linkLabel linkUrl endsAt updatedAt }
  }
`;

export const CREATE_CHANGELOG_ENTRY = gql`
  mutation CreateChangelogEntry($input: ChangelogInput!) {
    createChangelogEntry(input: $input) { ${CHANGELOG_FIELDS} }
  }
`;

export const UPDATE_CHANGELOG_ENTRY = gql`
  mutation UpdateChangelogEntry($id: ID!, $input: ChangelogInput!) {
    updateChangelogEntry(id: $id, input: $input) { ${CHANGELOG_FIELDS} }
  }
`;

export const DELETE_CHANGELOG_ENTRY = gql`
  mutation DeleteChangelogEntry($id: ID!) {
    deleteChangelogEntry(id: $id)
  }
`;

export const SUBMIT_COURSE_REVIEW = gql`
  mutation SubmitCourseReview($courseId: ID!, $rating: Int!, $comment: String!) {
    submitCourseReview(courseId: $courseId, rating: $rating, comment: $comment) { id rating comment status }
  }
`;

export const MODERATE_COURSE_REVIEW = gql`
  mutation ModerateCourseReview($id: ID!, $status: String!) {
    moderateCourseReview(id: $id, status: $status) { id status }
  }
`;

export const CREATE_SUCCESS_STORY = gql`
  mutation CreateSuccessStory($input: SuccessStoryInput!) {
    createSuccessStory(input: $input) { ${STORY_FIELDS} }
  }
`;

export const UPDATE_SUCCESS_STORY = gql`
  mutation UpdateSuccessStory($id: ID!, $input: SuccessStoryInput!) {
    updateSuccessStory(id: $id, input: $input) { ${STORY_FIELDS} }
  }
`;

export const DELETE_SUCCESS_STORY = gql`
  mutation DeleteSuccessStory($id: ID!) {
    deleteSuccessStory(id: $id)
  }
`;

export const SET_RECORDING_CAPTIONS = gql`
  mutation SetRecordingCaptions($recordingId: ID!, $captions: String!) {
    setRecordingCaptions(recordingId: $recordingId, captions: $captions) { id hasCaptions }
  }
`;
