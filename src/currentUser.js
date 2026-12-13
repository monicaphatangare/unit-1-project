import { getUsers, getCurrentUserId } from "./utils/userStorage";

const userId = getCurrentUserId();

const currentUser = getUsers().find(
    user => user.id === userId
);

export default currentUser;