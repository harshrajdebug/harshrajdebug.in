"""Rebuild harsh/prs.json: every merged pull request by harshrajdebug, newest first.

Each entry is [repo, number, title, url]; the city gives one to each car.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

QUERY = "is:pr author:harshrajdebug is:merged"
OUT = "harsh/prs.json"


def search(page):
    url = (
        "https://api.github.com/search/issues?per_page=100&page=%d&q=%s"
        % (page, urllib.parse.quote(QUERY))
    )
    req = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json"})
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        req.add_header("Authorization", "Bearer " + token)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


def main():
    first = search(1)
    total, items = first["total_count"], list(first["items"])
    page = 1
    while len(items) < total:
        page += 1
        batch = search(page)["items"]
        if not batch:
            break
        items += batch
    if not items or len(items) != total:
        sys.exit("got %d of %d results, leaving %s unchanged" % (len(items), total, OUT))
    items.sort(key=lambda i: i["pull_request"]["merged_at"] or "", reverse=True)
    prs = [
        [i["repository_url"].split("/repos/", 1)[1], i["number"], i["title"], i["html_url"]]
        for i in items
    ]
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("[\n" + ",\n".join(json.dumps(p, ensure_ascii=False) for p in prs) + "\n]\n")
    print("%d merged pull requests written to %s" % (len(prs), OUT))


if __name__ == "__main__":
    main()
