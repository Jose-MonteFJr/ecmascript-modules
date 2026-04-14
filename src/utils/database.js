const databaseType = {
  userType: "admin",
  type: "datalocal",
};

const connectDatabase = async (dbName) => {
  // Logica de conexão
  console.log(`Conectando ao banco de dados: ${dbName}...`);
};

const disconnectDatabase = async () => {
  new Promise((resolve) => {
    setTimeout(() => {
      resolve = console.log("Desconectando...");
    }, 3000);
  });
};

// Export default (1 elemento)

// export default connectDatabase;

// Export (vários elementos)

export { connectDatabase, disconnectDatabase, databaseType };
