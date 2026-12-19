// Keep token-file tests on the temporary HOME they create.
// A runner XDG_CONFIG_HOME would otherwise send every test to one shared file.
process.env.XDG_CONFIG_HOME = "";
delete process.env.PEEKABOOP_TOKEN;
