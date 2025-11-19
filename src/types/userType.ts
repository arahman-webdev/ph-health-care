export interface userInterface {
  userId: string;
  userEmail: string;
  userRole: "ADMIN" | "DOCTOR" | "PATIENT";
  exp: number;
  iat: number;
}