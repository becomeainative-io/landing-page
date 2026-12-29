# Lesson 08 practice and test task

## Contents

- [Before you start](#before-you-start)
- [How this practice works](#how-this-practice-works)
- [Rules for OpenRouter](#rules-for-openrouter)
- [Part 1: Compare models on Artificial Analysis](#part-1-compare-models-on-artificial-analysis)
  - [Task 1: Find out what the benchmarks measure](#task-1-find-out-what-the-benchmarks-measure)
  - [Task 2: Compare three models](#task-2-compare-three-models)
  - [Task 3: Vote in the image arena](#task-3-vote-in-the-image-arena)
  - [Task 4: Find the best decision model](#task-4-find-the-best-decision-model)
- [Part 2: Connect OpenRouter](#part-2-connect-openrouter)
  - [Task 5: Get your key and keep it safe](#task-5-get-your-key-and-keep-it-safe)
- [Part 3: Send requests to different LLMs](#part-3-send-requests-to-different-llms)
  - [Task 6: Ask three models the same question](#task-6-ask-three-models-the-same-question)
- [Part 4: Ask a decision model](#part-4-ask-a-decision-model)
  - [Task 7: Process ten customer reviews](#task-7-process-ten-customer-reviews)
- [Part 5: Change the engine of Claude Code](#part-5-change-the-engine-of-claude-code)
  - [Task 8: Start Claude Code with a different model](#task-8-start-claude-code-with-a-different-model)
  - [Task 9: Put Claude back](#task-9-put-claude-back)
- [If something does not work](#if-something-does-not-work)
- [Send your results for review](#send-your-results-for-review)

## Before you start

- You read the theory of Lesson 08.
- The `becomeainative-os` project is open in VS Code, with the Claude Code panel in **Auto** mode.
- This file is in the folder `lesson-8/` in the root of your project.
- You are ready to spend 5 dollars on OpenRouter. You pay online by card in Task 5.

## How this practice works

You do nine short tasks in five parts. First, you compare models on an independent site. Then you get your own key and send requests to different models. After that, you ask a decision model. At the end, you change the engine of Claude Code, and then you put Claude back.

Make the results file now. Send this text to Claude Code:

```text
Make the file lesson-8/lesson-8-test-results.md. Write the title "Lesson 08 test results" and today's date. Then add nine empty sections, "Task 1" to "Task 9". In each section, add two lines: "What I did:" and "What I noticed:".
```

Do not fill the file by hand. After each task, send this text to Claude Code:

```text
Ask me what I did and what I noticed in this task, one question at a time. Do not suggest answers. Then fill "What I did" and "What I noticed" in lesson-8/lesson-8-test-results.md from my answers. Keep my words.
```

We want to read your thoughts, not the thoughts of a model.

## Rules for OpenRouter

You send requests to a service outside of your company, and you pay for them. These rules protect you.

1. **Send only the examples from this file.** Do not send real data of your company, of your customers or of your colleagues.
2. **Keep the key secret.** The key is like the password of your wallet. Never write it in the chat, in the results file or in a message. Never show it on a screenshot.
3. **Set a spend limit on the key.** Then a mistake cannot use all of your money.
4. **If another person saw the key, delete it.** Open the page of your keys on OpenRouter, delete the key and make a new one.

## Part 1: Compare models on Artificial Analysis

### Task 1: Find out what the benchmarks measure

A score of 60 tells you nothing if you do not know what the test was. In this task, you look inside the Intelligence Index.

1. Open [the method of the Intelligence Index](https://artificialanalysis.ai/methodology/intelligence-benchmarking). Find the table with the list of benchmarks.
2. Select one benchmark from the list. It must be near to your work, for example a benchmark about documents or business processes.
3. Send this text to Claude Code. Put the name of your benchmark in the brackets:

    ```text
    Read https://artificialanalysis.ai/methodology/intelligence-benchmarking. Explain this benchmark to me in simple words: [your benchmark]. Tell me: what task the model gets, who or what gives the score, and what a high score does not tell me.
    ```

4. Add this task to the results file: what you did, and what you noticed.

### Task 2: Compare three models

1. Before you open the site, think which company makes the best model for its price, in your opinion.
2. Open [the leaderboard of models](https://artificialanalysis.ai/leaderboards/models).
3. Select three models: one of the best models, one cheap model and one open-weight model. Use the filters above the table.
4. Compare the Intelligence Index, the cost per task, the time per task and the context window of the three models. Do the numbers agree with your first opinion?
5. Add this task to the results file: what you did, and what you noticed.

### Task 3: Vote in the image arena

In the image arena, people compare images that different models made. In this task, you are one of these people.

1. Open [the image arena](https://artificialanalysis.ai/image/arena). You see two images for one description.
2. Vote for the better image. Do this at least five times.
3. Add this task to the results file: what you did, and what you noticed.

### Task 4: Find the best decision model

A decision model does not write text or make images. It selects an answer and gives its probability.

1. On the Artificial Analysis site, find the page that compares decision models. We do not give you the link, because the search is a part of the task.
2. Find the decision model with the highest score.
3. Add this task to the results file: what you did, and what you noticed.

## Part 2: Connect OpenRouter

### Task 5: Get your key and keep it safe

The names of the buttons on the site can change. If you do not find a button, ask Claude Code.

1. Open [OpenRouter](https://openrouter.ai/) and make an account.
2. Open [the page of your credits](https://openrouter.ai/settings/credits). Add 5 dollars.
3. Send this text to Claude Code:

    ```text
    Prepare a safe place for my OpenRouter key. Make the file openrouter.env in the root of this project. If the file is already there, do not change its other lines. Add the line OPENROUTER_API_KEY= without a value. Then make sure that openrouter.env and .claude/settings.local.json are in .gitignore. From now on, do not open openrouter.env and do not show its text. Only scripts can read the key from it.
    ```

4. Open [the page of your keys](https://openrouter.ai/settings/keys) and make a new key. Name it `lesson-8`. Set its credit limit to 5 dollars.
5. Copy the key. OpenRouter shows it only one time.
6. In VS Code, open the file `openrouter.env`. Put the key immediately after `OPENROUTER_API_KEY=`, without spaces. Save the file and close it.
7. Send this text to Claude Code:

    ```text
    Test my OpenRouter key from openrouter.env. Send a short message to the model deepseek/deepseek-v4.1-flash through https://openrouter.ai/api/v1/chat/completions. Does the key work? Do not show the key.
    ```

8. Add this task to the results file: what you did, and what you noticed. Do not write the key.

## Part 3: Send requests to different LLMs

### Task 6: Ask three models the same question

1. Open [the catalog of models](https://openrouter.ai/models) on OpenRouter. Select three different models. You decide which ones.
2. Send this text to Claude Code. Put the names of your models in the brackets:

    ```text
    Write a Python script, lesson-8/ask_model.py, that sends a question to a model through OpenRouter. It prints the answer, the time, the tokens and the cost. It reads the key from openrouter.env and never prints it. Then call these three models with it: [your three models]. Send the same question to each one: "Write to a customer that the release moves by two weeks. Use exactly three sentences. Do not use the words sorry, unfortunately and delay." Show me the three answers and a table with the time, the tokens and the cost.
    ```

3. Look at each answer. Does it have exactly three sentences? Does it use a word from the forbidden list?
4. Open [the activity page](https://openrouter.ai/activity) of OpenRouter. Find your three requests there.
5. Add this task to the results file: what you did, and what you noticed.

## Part 4: Ask a decision model

### Task 7: Process ten customer reviews

In this task, a decision model answers 10 questions about each of 10 reviews. These are 100 decisions. We do not give you the prompts. Write them yourself.

1. Ask Claude Code to make 10 fake customer reviews of a product. Do not use real reviews.
2. Select a decision model on OpenRouter. You decide which one.
3. Prepare 10 questions for the reviews. For example: "Is the customer angry?" or "How urgent is the problem, from 1 to 5?"
4. Ask Claude Code to send each review with all 10 questions to your decision model. Tell it to read [the guide to decision models](https://openrouter.ai/docs/guides/features/decisions.md) first, and to use the key from `openrouter.env`.
5. Ask Claude Code how much the processing of all the reviews cost, and how much time it took.
6. Add this task to the results file: what you did, and what you noticed.

## Part 5: Change the engine of Claude Code

In the theory, you changed the engine and kept the car. Now you do it. For a short time, Claude Code works with a model of a different company.

CAUTION: Read Task 9 before you start Task 8. If the new model does not work, Claude cannot help you, and you must put Claude back by hand.

### Task 8: Start Claude Code with a different model

1. Send this text to Claude Code:

    ```text
    Add the block below to .claude/settings.local.json of this project. If the file is not there, make it. If it has other settings, keep them. Do not put my key in the file, I will do it myself. Make sure that the file is in .gitignore.

    {
      "env": {
        "ANTHROPIC_BASE_URL": "https://openrouter.ai/api",
        "ANTHROPIC_AUTH_TOKEN": "PUT-YOUR-OPENROUTER-KEY-HERE",
        "ANTHROPIC_API_KEY": "",
        "ANTHROPIC_DEFAULT_FABLE_MODEL": "moonshotai/kimi-k3.1-pro",
        "ANTHROPIC_DEFAULT_OPUS_MODEL": "minimax/minimax-m4",
        "ANTHROPIC_DEFAULT_SONNET_MODEL": "deepseek/deepseek-v4.1-flash",
        "ANTHROPIC_DEFAULT_HAIKU_MODEL": "openai/gpt-6-luna",
        "CLAUDE_CODE_SUBAGENT_MODEL": "mistralai/mistral-5-flash"
      }
    }
    ```

    The first line tells Claude Code where to send the requests. The second line is your key. The last five lines give it five models of five companies. The last line is the model for subagents.

2. Open `.claude/settings.local.json` in VS Code. Put your OpenRouter key in the place of `PUT-YOUR-OPENROUTER-KEY-HERE`. Keep the quotation marks. Save the file and close it.
3. Close all windows of VS Code, and open your project again. A new conversation is not sufficient.
4. In a new conversation, type `/status`. Find the address `https://openrouter.ai/api`.
5. Type `/model`. Claude Code shows you the new models.
6. Play with the models. Change from one model to a different one, and give each of them a small task from your work. Do not use real data of your company.
7. Compare the models. Which ones work well? Which ones do not work?
8. Open [the activity page](https://openrouter.ai/activity) of OpenRouter. Look at the names of the models in the newest requests, and at their cost. This page is the proof of which model did the work.
9. Add this task to the results file: what you did, and what you noticed.

### Task 9: Put Claude back

Do these steps by hand.

1. Open `.claude/settings.local.json` in VS Code.
2. If the file has only the block `env`, delete the file. If it has other settings, delete only the block `env`, and keep the other settings.
3. Close all windows of VS Code, and open your project again.
4. In a new conversation, type `/status`. Make sure that the address of OpenRouter is not there. If Claude Code asks you to sign in, sign in with your Claude account.
5. Send this text to Claude Code:

    ```text
    Make sure that .claude/settings.local.json and .claude/settings.json of this project have no OpenRouter address and no ANTHROPIC_ settings. Tell me only yes or no for each file. Do not show any keys.
    ```

6. Add this task to the results file: what you did, and what you noticed.

Your key stays in `openrouter.env`, so you can use other models in your scripts after this lesson. If you do not need the key, delete it on [the page of your keys](https://openrouter.ai/settings/keys).

## If something does not work

- **The key does not work.** Make sure that the line in `openrouter.env` has no spaces and no quotation marks. Make sure that you have credits and that the key did not reach its limit.
- **OpenRouter does not know the model.** The names of models change. Ask Claude Code to find the newest name in the OpenRouter catalog.
- **`/status` still shows your Claude account in Task 8.** Make sure that you closed all windows of VS Code. If this does not help, sign out of Claude Code, and open the project again. In Task 9, you sign in again.
- **The new model gives errors or stops.** This can occur. Write the error in the results file, and go to Task 9.

## Send your results for review

1. Open `lesson-8/lesson-8-test-results.md`. Make sure that all nine sections have text.
2. Make sure that the file does not have your key and does not have data of your company.
3. Send this text to Claude Code:

    ```text
    Make sure that lesson-8/lesson-8-test-results.md has no secrets and no personal data. Then send it to the Slack cohort channel. Mention @channel in the message. Send me the link to the message.
    ```

4. Click the link. Make sure that the message is in the correct Slack channel. If it is not, tell Claude to correct it.

**Stuck?** Write the full error message in the cohort channel. Before you send it, make sure that it does not show your key.
