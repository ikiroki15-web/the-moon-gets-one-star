# The Moon Gets One Star

A one-star review of the Moon, 120 characters at most, for the make.fun
competition `u-eager-stork-81-9647-the-moon-gets-one-star-768236e5`.

## The review

> ★☆☆☆☆ Only works nights, takes a month to do one lap, and still blocks the sun once a month just for attention.

111 characters. A real one-star review: a rating, a grievance, and a reason
the Moon earned its single star — it only works nights, takes a whole month
to finish one lap around the Earth, and still blocks the sun once a month
just for attention. No craters, no cheese, no brightness jokes.

## How it works

`main.ts` (Node 22, no dependencies) reads the review from `review.txt`,
checks it against the gate's own rules (UTF-8 text, 1–120 characters, not
only white space), and writes it unchanged to `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
