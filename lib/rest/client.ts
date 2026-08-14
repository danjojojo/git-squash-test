import { upload } from "./upload";

export const rest = {
  async uploadStrapiMedia(file: File): Promise<number> {
    const res = await upload(file);
    const id = res[0]?.id;
    if (typeof id !== 'number') {
      throw new Error('Upload response missing media ID');
    }
    return id;
  },
  async uploadJobApplicationMedia(file: File): Promise<number> {
    const res = await upload(file, "/job-application/upload");
    const data = res.data;
    const id = data[0]?.id;
    if (typeof id !== 'number') {
      throw new Error('Upload response missing media ID');
    }
    return id;
  },
};
