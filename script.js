```javascript
let votes = {
    A: 0,
    B: 0,
    C: 0
};

let hasVoted = false;

function vote(candidate) {
    if (hasVoted) {
        document.getElementById("message").textContent =
            "You have already voted in this session.";
        return;
    }

    if (!Object.prototype.hasOwnProperty.call(votes, candidate)) {
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to vote for Candidate " + candidate + "?"
    );

    if (!confirmed) {
        return;
    }

    votes[candidate]++;
    hasVoted = true;

    document.getElementById("voteA").textContent = votes.A;
    document.getElementById("voteB").textContent = votes.B;
    document.getElementById("voteC").textContent = votes.C;

    document.querySelectorAll(".candidate button").forEach(button => {
        button.disabled = true;
    });

    document.getElementById("message").textContent =
        "Your demo vote has been recorded successfully!";
}
```
