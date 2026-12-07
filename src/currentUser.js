import providers from "./providers";

const currentUser = providers.find((provider) => provider.id === 3);

export default currentUser;