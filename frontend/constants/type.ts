export type StudentPropTypes = {
  codeExp?: Date;
  createdAt?: Date;
  email?: string;
  isVerify?: boolean;
  name?: string;
  phone?: string;
  role?: string;
  token?: string;
  address?: string;
  lesson?: [];
  username?: string;
};

export type LessonPropTypes = {
  id?: string;
  createdAt?: string;
  title?: string;
  studentPhone: string[];
  status?: string;
  description?: string;
  done?: string[];
  isActive?: boolean;
};

export type UserPropTypes = {
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  address?: string;
};

export type MessagePropTypes = {
  from?: string;
  isSeen?: boolean;
  message?: string;
  timestamp?: string;
};
