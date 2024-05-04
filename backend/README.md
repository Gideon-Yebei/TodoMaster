## MongoDB Database Operations

This section provides instructions on how to restore and create a dump of the MongoDB database and how to restore the database from the dump.

### Prerequisites

Before proceeding, ensure that you have the MongoDB Database Tools installed. If not, you can download them from the [official MongoDB website](https://www.mongodb.com/try/download/database-tools).

### Restoring the Database

To restore the MongoDB database from a dump, follow these steps:

1. Open your terminal.

2. Navigate to the directory where the dump is located. In this project, the dump is located in the `./api/database/dump` directory:

 ```bash
 cd ./api/database
 ```
 
3. Run the following command to restore the database:

 ```bash
 mongorestore dump/
 ```

4. The database should now be restored.

5. When modifying the database, remember to create a new dump and commit it to the repository.

### Creating a Database Dump

To create a dump of the MongoDB database, follow these steps:

1. Ensure that you have the MongoDB Database Tools installed. If not, you can download them from the [official MongoDB website](https://www.mongodb.com/try/download/database-tools).

2. Open your terminal.

3. Navigate to the `backend/api/database` directory:

 ```bash
 cd ./api/database
 ```

4. Run the following command to create a dump of the database:

 ```bash
 mongodump --db=todomaster
 ```

 This will create a dump of the database in the `dump` directory.
