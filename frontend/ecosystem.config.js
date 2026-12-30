module.exports = {
  apps: [
    {
      name: "frontend",
      cwd: "/home/theenglishraj-frontend",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3000
      }
    }
  ]
};
