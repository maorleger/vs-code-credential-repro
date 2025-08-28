const {
  VisualStudioCodeCredential,
  useIdentityPlugin,
} = require("@azure/identity");
const { vsCodePlugin } = require("@azure/identity-vscode");
useIdentityPlugin(vsCodePlugin);

const credential = new VisualStudioCodeCredential({
  loggingOptions: {
    allowLoggingAccountIdentifiers: true,
    enableUnsafeSupportLogging: true,
  },
});

async function main() {
  const token = await credential.getToken(
    "https://management.azure.com/.default"
  );

  console.log("Token acquired:", token.token);
}
main().catch(console.error);
