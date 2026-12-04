# Lesson 07 practice and test task

## The case

You are a product manager at Umami. The analyst is on vacation. You must report on applications for early access to scheduled reports at the product meeting today.

You use Claude Code to get the numbers from PostgreSQL. How many applications did the service accept? How many of those submissions did Umami record?

## Before you start

- Read the theory of Lesson 07. View all its videos. Read the other lesson materials.
- Open `becomeainative-os` and Claude Code in Visual Studio Code. Make sure that Claude Code can read the Sandbox knowledge base.
- Make sure that you have read-only credentials for the Sandbox PostgreSQL test database.

## Practice

### 1. Find the database instructions in the knowledge base

Tell Claude Code to search the Sandbox knowledge base for the Umami analytics database documentation. Find the instructions for a read-only connection to the PostgreSQL test database. Open the source page and read the connection steps.

### 2. Test the connection and read the data

Tell Claude Code to read the database documentation from Step 1. Tell it to do a connection test. Tell it to show the types of data and the date ranges for each type.

### 3. Create the CSV table

Tell Claude Code to create `lesson-7/umami-applications.csv` for the applications in this case. Use one row per day from 5 through 18 October 2026 (UTC).

Use these four columns.

- Date
- Number of applications that users start on that date
- Number of applications that the service accepts on that date
- Number of those accepted applications that Umami records

### 4. Make an HTML dashboard

Give Claude Code this task.

> Create an HTML dashboard in `lesson-7/tracking.html` with data from PostgreSQL. Use the applications that the service accepts from 5 through 18 October 2026 (UTC). Show the percentage of those applications that Umami records. Show this percentage from different perspectives. Choose the comparisons and charts.

### 5. Draw the database relationships

Tell Claude Code to use the database documentation from Step 1. Tell it to read the table and key definitions in PostgreSQL. Then tell it to save the diagram as one HTML file, `lesson-7/db-rel.html`.

Group the tables by schema. For each table, show what one row represents and which fields it contains. Mark the primary key and foreign keys. Label each connection with the fields it uses. Show which connections are optional and which can match many rows.

Open the diagram in a browser. Use it to find where the database stores an application's start time, its submission time and its Umami events. Make sure that the diagram shows how one application can have zero or more Umami events.

## Test task

Collect these three practice files.

- `lesson-7/umami-applications.csv`
- `lesson-7/tracking.html`
- `lesson-7/db-rel.html`

Attach all three files to one message in your Slack cohort channel. Start the message with `TEST Lesson 07`. Open the sent message and make sure that it has all three files.

## Self-check

- The CSV opens as a table. It contains only dates and counts from the test database.
- The HTML dashboard opens in a browser and shows the percentage for the specified period.
