const statuses = ["toDo", "inProgress", "awaitFeedback", "done"];

const tasks = [
  {
    "id": 1,
    "title": "Contact Form & Imprint",
    "description": "Create a contact form and imprint page.",
    "dueDate": "2027-01-05",
    "priority": "urgent",
    "assignedTo": ["AM", "EM", "MB"],
    "category": "User Story",
    "status": "toDo",
    "subtasks": [
      {
        "id": 1,
        "title": "Create contact form",
        "completed": false
      },
      {
        "id": 2,
        "title": "Create imprint page",
        "completed": false
      }
    ]
  },
  {
    "id": 2,
    "title": "Kochwelt Page & Recipe Recommender",
    "description": "Build start page with recipe recommendation functionality.",
    "dueDate": "2027-01-08",
    "priority": "medium",
    "assignedTo": ["AM", "EM", "MB"],
    "category": "User Story",
    "status": "inProgress",
    "subtasks": [
      {
        "id": 1,
        "title": "Create start page",
        "completed": true
      },
      {
        "id": 2,
        "title": "Implement recipe recommendation",
        "completed": false
      }
    ]
  },
  {
    "id": 3,
    "title": "HTML Base Template Creation",
    "description": "Create reusable HTML base templates for the project.",
    "dueDate": "2027-01-10",
    "priority": "low",
    "assignedTo": ["AM", "EM", "MB"],
    "category": "Technical Task",
    "status": "awaitFeedback",
    "subtasks": [
      {
        "id": 1,
        "title": "Create HTML boilerplate",
        "completed": true
      },
      {
        "id": 2,
        "title": "Add reusable components",
        "completed": true
      }
    ]
  },
  {
    "id": 4,
    "title": "Daily Kochwelt Recipe",
    "description": "Implement daily recipe and portion calculator.",
    "dueDate": "2027-01-12",
    "priority": "medium",
    "assignedTo": ["AM", "EM", "MB"],
    "category": "User Story",
    "status": "awaitFeedback",
    "subtasks": [
      {
        "id": 1,
        "title": "Implement daily recipe",
        "completed": true
      },
      {
        "id": 2,
        "title": "Create portion calculator",
        "completed": false
      }
    ]
  },
  {
    "id": 5,
    "title": "CSS Architecture Planning",
    "description": "Define CSS naming conventions and structure for the project.",
    "dueDate": "2027-01-03",
    "priority": "urgent",
    "assignedTo": ["AM", "EM", "MB"],
    "category": "Technical Task",
    "status": "done",
    "subtasks": [
      {
        "id": 1,
        "title": "Define CSS naming conventions",
        "completed": true
      },
      {
        "id": 2,
        "title": "Create CSS folder structure",
        "completed": true
      }
    ]
  }
]


init();

function init() {
    showGreeting("Sofia Müller");
    statuses.forEach(statusValue => {
        showTaskCounter("status", statusValue);
    });
    showTaskCounter("priority", "urgent");
    
    showNextUrgentTaskDate();

    showTasksLength();
}


function getGreeting() {
    const currentHour = new Date().getHours();

    if (currentHour >= 5 && currentHour < 12) {
        return "Good morning,";
    } else if (currentHour >= 12 && currentHour < 18) {
        return "Good afternoon,";
    } else if (currentHour >=18 && currentHour < 21) {
        return "Good evening,";
    } else {
        return "Good night,";
    }
}


function showGreeting(name) {
    const greetingElement = document.getElementById("greeting");
    const userNameElement = document.getElementById("userName");

    greetingElement.innerText = getGreeting();
    userNameElement.innerText = name;
}


function getTaskCount(categoryKey, categoryValue) {
     return tasks.filter(task => {
        return task[categoryKey] === categoryValue
    }).length;
}


function showTaskCounter(categoryKey, categoryValue) {
    const counterElement = document.getElementById(categoryValue + "Counter");
    const taskCount = getTaskCount(categoryKey, categoryValue);

    counterElement.innerText = taskCount;
}


function getNextUrgentTaskDate() {
    const urgentTasks = tasks
        .filter(task => task.priority === "urgent")
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    
    return urgentTasks.length > 0 ? urgentTasks[0].dueDate : null;
}


function showNextUrgentTaskDate() {
    const dateElement = document.getElementById("deadlineDate");
    const nextDate = getNextUrgentTaskDate();

    if (nextDate == null) {
        dateElement.innerText = "No";
    } else {
        dateElement.innerText = formatDate(nextDate);
    }
    
}


function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}


function showTasksLength() {
    const taskCountElement = document.getElementById("tasksInBoardCounter");

    taskCountElement.innerText = tasks.length;
}