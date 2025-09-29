import {
  LessonPropTypes,
  MessagePropTypes,
  StudentPropTypes,
} from "@/constants/type";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const addStudent = async (
  name: string,
  email: string,
  phone: string
) => {
  try {
    const res = await axios.post(`${API_URL}/instructor/addStudent`, {
      name,
      email,
      phone,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const verifyAccount = async (
  token: string | null,
  username: string,
  password: string
) => {
  try {
    const res = await axios.post(`${API_URL}/student/verifyAccount`, {
      token,
      username,
      password,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllStudent = async () => {
  try {
    const res = await axios.get(`${API_URL}/instructor/students`);
    return res.data.students;
  } catch (error) {
    console.log(error);
  }
};

export const getStudent = async (phone: string) => {
  try {
    const res = await axios.get(`${API_URL}/instructor/student/${phone}`);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const editStudent = async (studentInfo: StudentPropTypes) => {
  try {
    const res = await axios.put(
      `${API_URL}/instructor/student/${studentInfo.phone}`,
      {
        name: studentInfo.name,
        email: studentInfo.email,
        address: studentInfo.address,
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteStudent = async (phoneNumber: string) => {
  try {
    const res = await axios.delete(
      `${API_URL}/instructor/student/${phoneNumber}`
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllLessons = async () => {
  try {
    const res = await axios.get(`${API_URL}/instructor/getLesson`);
    return res.data.lessons;
  } catch (error) {
    console.log(error);
  }
};

export const assignLesson = async (lessonInfo: LessonPropTypes) => {
  try {
    const res = await axios.post(`${API_URL}/instructor/assignLesson`, {
      title: lessonInfo.title,
      description: lessonInfo.description,
      studentPhone: lessonInfo.studentPhone,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getMyLessons = async (phoneNumber: string) => {
  try {
    const res = await axios.get(
      `${API_URL}/student/myLessons?phone=${phoneNumber}`
    );
    return res.data.lessons;
  } catch (error) {
    console.log(error);
  }
};

export const markDone = async (phone: string, lessonId: string) => {
  try {
    const res = await axios.post(`${API_URL}/student/mark`, {
      phone,
      lessonId,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const login = async (username: string, password: string) => {
  try {
    const res = await axios.post(
      `${API_URL}/auth/login`,
      {
        username,
        password,
      },
      { withCredentials: true }
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const loginEmail = async (email: string) => {
  try {
    const res = await axios.post(`${API_URL}/student/loginEmail`, {
      email,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const loginPhone = async (phone: string) => {
  try {
    const res = await axios.post(`${API_URL}/auth/loginPhone`, {
      phone,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const verifyOTP = async (
  rep: string,
  otp: number,
  type: "email" | "phone"
) => {
  try {
    console.log(type);
    if (type === "email") {
      console.log(type);
      const res = await axios.post(
        `${API_URL}/student/validateOTP`,
        {
          email: rep,
          otp,
        },
        { withCredentials: true }
      );
      return res.data;
    } else {
      const res = await axios.post(
        `${API_URL}/auth/verifyPhone`,
        {
          phone: rep,
          otp,
        },
        { withCredentials: true }
      );
      console.log(res);
      return res.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const getConversations = async (phoneTo: string, phoneFrom: string) => {
  try {
    const res = await axios.post(`${API_URL}/chat/getConversations`, {
      phoneTo,
      phoneFrom,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateConversations = async (
  currentDocId: string,
  messages: MessagePropTypes[]
) => {
  try {
    const res = await axios.post(`${API_URL}/chat/updateConversations`, {
      currentDocId,
      messages,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getUser = async () => {
  try {
    const res = await axios.get(`${API_URL}/chat/getUser`);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const logoutAccount = async () => {
  try {
    const res = await axios.post(
      `${API_URL}/auth/logout`,
      {},
      {
        withCredentials: true,
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const editProfile = async (myProfile: StudentPropTypes) => {
  try {
    const res = await axios.put(`${API_URL}/student/editProfile`, {
      name: myProfile.name,
      email: myProfile.email,
      address: myProfile.address,
      phone: myProfile.phone,
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteLesson = async (title: string) => {
  try {
    const res = await axios.delete(
      `${API_URL}/instructor/lesson?title=${title}`
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
