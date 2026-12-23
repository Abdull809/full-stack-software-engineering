
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdullahi",
  location: "Garissa, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Learn TypeScript",
    "Build real-world applications"
  ],
  githubUrl: "https://github.com/Abdull809"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
