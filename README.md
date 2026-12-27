# Janus

What changed in my cloud account, and what is it costing me?

I'm starting Janus to answer that question for my own infrastructure. I'm writing the backend myself in Node.js and Express to learn software design patterns by applying them to real problems.

## First experiment

I'll start with read-only access to one AWS account. My first goal is to list EC2 instances across enabled regions and show which ones are running or stopped. If a region can't be scanned, Janus should say so.

Next, I want to compare what exists, what shows recent activity, and what still costs money. A stopped instance with a billable disk is a good first test.

## What I want to learn

When I add Azure and Google Cloud, I'll try the Adapter pattern to give the backend a common way to read inventory while keeping each provider's original status. I'll document where the pattern helps and where it adds unnecessary complexity.

Later, I'd like to try a small local AI model that explains changes using data Janus collects. The backend will calculate the numbers so I can check each explanation against the underlying records.

This first commit records the idea. There's no working scanner yet. I'll decide whether to open-source Janus after testing it on my own account.
