# 11.1 Warm up

I picked Python as the language.

For linting the team could use Ruff. It is fast and it can also format the code, so the team would not need many different tools. Other options are Flake8 and Pylint. If the code has type hints, mypy can check the types in the same step.

For testing the most common tool is pytest. Python also has unittest built in, but pytest tests are usually shorter to write.

Building is a bit different than in JavaScript because Python code does not need to be bundled. If the project is a library, the build tool can make a package from it. If it is a web application, the build step would probably be building a Docker image.

Besides Jenkins and GitHub Actions there are for example GitLab CI/CD, CircleCI, Azure Pipelines, Bitbucket Pipelines and TeamCity.

I think a cloud-based environment is better for this team. There are only six people and the release is soon, so it does not make sense to spend time on setting up and updating an own server. The setup is also quite normal, so the cloud service should have everything that is needed.

A self-hosted environment could be better if the tests need special hardware such as a GPU, if the builds are so long that the cloud becomes expensive, or if the code is not allowed to leave the company's own network. To decide this I would need to know how long the builds take, how often they run, how much they would cost, and what kind of security rules the company has.
