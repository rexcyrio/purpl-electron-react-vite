export default async function getSmallIconQueryFn(filePath: string) {
  try {
    const { status, message, data } = await window.api.getSmallIcon(filePath);

    if (status !== 200) {
      return {
        error: {
          status: status,
          message: message
        }
      };
    }

    return { data };
  } catch (error) {
    return {
      error: {
        status: -1,
        message: "An unknown error occurred over IPC"
      }
    };
  }
}
