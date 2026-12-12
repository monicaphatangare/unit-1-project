import providers from "./providers";

const currentUser = providers.find((provider) => provider.id === 2);

export default currentUser;