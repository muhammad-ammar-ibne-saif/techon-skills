import { gql } from "@apollo/client";

export const GET_USERS = gql`
    query GetUsers($includeDeleted: Boolean) {
        getUsers(includeDeleted: $includeDeleted) {
            id
            twoFactorEnabled
            email
            fullName
            phoneNumber
            profilePicture
            role
            status
            isDeleted
            isBlocked
            isSuspended
            hasPassword
            enrolledCourses {
                id
                title
                slug
            }
            requestedCourses {
                id
                title
                slug
            }
            payments {
                id
                amount
            }
            createdAt
            updatedAt
        }
    }
`;

export const GET_USER_PROFILE_INFO = gql`
    query GetUserProfileInfo {
        userProfileInfo {
            id
            email
            fullName
            phoneNumber
            profilePicture
            role
            status
            createdAt
            updatedAt
            allowedMarkGradesOn
            enrolledCourses {
                id
                title
                slug
            }
            requestedCourses {
                id
                title
                slug
            }
        }
    }
`;

export const GET_USER_BY_ID = gql`
    query GetUserById($id: ID!) {
        getUser(id: $id) {
            id
            email
            fullName
            phoneNumber
            profilePicture
            role
            status
            isBlocked
            isSuspended
            isDeleted
            enrolledCourses {
                id
                title
                slug
            }
            requestedCourses {
                id
                title
                slug
            }
            allowedMarkGradesOn
            payments {
                id
                amount
            }
            createdAt
            updatedAt
        }
    }
`;

export const GET_USERS_BY_ROLE = gql`
    query GetUsersByRole($role: UserRole!) {
        getUsersByRole(role: $role) {
            id
            email
            fullName
            role
            status
        }
    }
`;

export const GET_USERS_BY_STATUS = gql`
    query GetUsersByStatus($status: UserStatus!) {
        getUsersByStatus(status: $status) {
            id
            email
            fullName
            role
            status
        }
    }
`;

export const GET_COURSE_ENROLLMENT_REQUESTS = gql`
    query GetCourseEnrollmentRequests {
        getCourseEnrollmentRequests {
            userId
            courseId
            user {
                id
                email
                fullName
            }
            course {
                id
                title
                slug
                feePerMonth
                totalNumberOfInstallments
                totalFee
                currency
            }
        }
    }
`;
export const GET_MY_PASSWORD_STATUS = gql`
    query GetMyPasswordStatus {
        userProfileInfo {
            id
            hasPassword
        }
    }
`;

export const GET_BINNED_USERS = gql`
    query GetBinnedUsers {
        getBinnedUsers {
            id
            email
            fullName
            phoneNumber
            role
            status
            marketingOptOut
            deletedAt
            deletedBy {
                id
                email
                fullName
            }
            enrolledCourses {
                id
                title
            }
            createdAt
        }
    }
`;
