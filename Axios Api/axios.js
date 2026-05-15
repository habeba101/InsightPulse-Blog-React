import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function RegisterUser(value) {
  try {
    const response = await api.post("/register", {
      username: value.username,
      email: value.email,
      password: value.password,
    });

    return response.status;
  } catch (err) {
    return err.response.data;
  }
}

export async function LoginUserReq(value) {
  try {
    const response = await api.post("/login", {
      email: value.email,
      password: value.password,
    });
    const { accessToken, user } = response.data;
    return {
      status: response.status,
      token: accessToken,
      name: user.username,
      email: user.email,
      id: user.id,
    };
  } catch (err) {
    return err.response;
  }
}

export async function addProfile(value) {
  try {
    const response = await api.post("/profiles", {
      id: value.id,
      username: value.username,
      email: value.email,
      bio: value.bio,
      authorAvatar: value.authorAvatar,
    });
    return "Profile added Successfully";
  } catch (err) {
    return err.response.data;
  }
}

export async function updateProfile(value) {
  try {
    const response = await api.put(`/profiles/${value.id}`, {
      id: value.id,
      username: value.username,
      email: value.email,
      bio: value.bio,
      authorAvatar: value.authorAvatar,
    });
    return "Profile Updates Successfully";
  } catch (err) {
    return err.response.data;
  }
}

export async function updatePost(value) {
  try {
    const response = await api.put(`/posts/${value.id}`, {
      id: value.id,
      author: value.author,
      authorAvatar: value.authorAvatar,
      title: value.title,
      description: value.description,
      imageUrl: value.imageUrl,
      topic: value.topic,
    });
    return "Post Updated Successfully";
  } catch (err) {
    return err.response.data;
  }
}

export async function addPost(value) {
  try {
    const response = await api.post("/posts", {
      id: value.id,
      author: value.author,
      authorAvatar: value.authorAvatar,
      title: value.title,
      description: value.description,
      imageUrl: value.imageUrl,
      topic: value.topic,
    });
    return "Post added Successfully";
  } catch (err) {
    return err.response.data;
  }
}
export async function deletePost(value) {
  try {
    const response = await api.delete(`/posts/${value.id}`);
    return "Post deleted Successfully";
  } catch (err) {
    return err.response.data;
  }
}
