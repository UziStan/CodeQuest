import type { Profile, ParentChildLink } from "./database";

export interface AuthUser {
  id: string;
  email: string;
}

export interface UserWithProfile extends AuthUser {
  profile: Profile;
}

export interface ParentWithChildren extends UserWithProfile {
  children: (ParentChildLink & { child_profile: Profile })[];
}

export interface KidWithParent extends UserWithProfile {
  parent_link: ParentChildLink | null;
}
