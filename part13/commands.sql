CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  author text,
  url text NOT NULL,
  title text NOT NULL,
  likes integer DEFAULT 0
);

INSERT INTO blogs (author, url, title) VALUES ('Anna', 'http://example.com/sql', 'Learning SQL');
INSERT INTO blogs (author, url, title, likes) VALUES ('Bob', 'http://example.com/postgres', 'Postgres is nice', 3);
