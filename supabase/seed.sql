-- ═══════════════════════════════════════════════
-- SEED DATA — Badges
-- ═══════════════════════════════════════════════

INSERT INTO badges (slug, title, description, icon_url, rarity, condition_json) VALUES
('first-code', 'First Code!', 'Run your very first line of code', '🚀', 'common', '{"type": "first_exercise_complete"}'),
('three-day-streak', 'On Fire!', 'Keep a 3-day coding streak going', '🔥', 'common', '{"type": "streak", "count": 3}'),
('seven-day-streak', 'Unstoppable!', 'Maintain a 7-day coding streak', '💪', 'rare', '{"type": "streak", "count": 7}'),
('thirty-day-streak', 'Legend!', '30 days of coding — you are a legend!', '👑', 'legendary', '{"type": "streak", "count": 30}'),
('bug-squasher', 'Bug Squasher', 'Fix your first bug challenge', '🐛', 'common', '{"type": "exercise_type_complete", "exercise_type": "fix_bug", "count": 1}'),
('bug-hunter', 'Bug Hunter', 'Fix 10 bug challenges', '🔍', 'rare', '{"type": "exercise_type_complete", "exercise_type": "fix_bug", "count": 10}'),
('first-course', 'Graduate', 'Complete your first course', '🎓', 'rare', '{"type": "course_complete", "count": 1}'),
('speed-coder', 'Speed Coder', 'Complete an exercise in under 60 seconds', '⚡', 'rare', '{"type": "speed_complete", "seconds": 60}'),
('perfect-score', 'Perfectionist', 'Get 100% on an exercise with no hints', '💯', 'epic', '{"type": "perfect_no_hints"}'),
('level-10', 'Double Digits', 'Reach Level 10', '🌟', 'epic', '{"type": "level_reached", "level": 10}'),
('level-20', 'Master Coder', 'Reach Level 20', '🏆', 'legendary', '{"type": "level_reached", "level": 20}'),
('helpful-hints', 'Hint Collector', 'Use 20 hints — learning is about asking!', '💡', 'common', '{"type": "hints_used", "count": 20}'),
('explorer', 'Explorer', 'Start 5 different courses', '🗺️', 'rare', '{"type": "courses_started", "count": 5}'),
('night-owl', 'Night Owl', 'Code after 8 PM', '🌙', 'common', '{"type": "time_of_day", "after": 20}'),
('early-bird', 'Early Bird', 'Code before 8 AM', '🐦', 'common', '{"type": "time_of_day", "before": 8}');

-- ═══════════════════════════════════════════════
-- SEED DATA — Intro Course: JavaScript Basics
-- ═══════════════════════════════════════════════

INSERT INTO courses (id, title, description, slug, language, min_grade, max_grade, difficulty, sort_order, is_published, total_lessons, total_xp) VALUES
('a0000000-0000-0000-0000-000000000001', 'JavaScript Quest: First Steps', 'Start your coding adventure! Learn the basics of JavaScript through fun challenges.', 'js-first-steps', 'javascript', 3, 7, 'beginner', 4, TRUE, 4, 400);

INSERT INTO courses (id, title, description, slug, language, min_grade, max_grade, difficulty, sort_order, is_published, total_lessons, total_xp) VALUES
('a0000000-0000-0000-0000-000000000002', 'HTML & CSS: Build Your World', 'Create colorful web pages! Learn HTML and CSS to bring your ideas to life.', 'html-css-basics', 'html_css', 3, 7, 'beginner', 2, FALSE, 3, 300);

INSERT INTO courses (id, title, description, slug, language, min_grade, max_grade, difficulty, sort_order, is_published, total_lessons, total_xp) VALUES
('a0000000-0000-0000-0000-000000000003', 'Python Adventures', 'Explore the world of Python! Perfect for creative problem-solvers.', 'python-adventures', 'python', 5, 7, 'intermediate', 3, FALSE, 3, 350);

-- Lessons for JS First Steps
INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'Hello World!', 'hello-world', 1, 'text_coding',
 '{"intro": "Every coder starts here! Let''s write your very first line of code.", "concept": "console.log() is how we make the computer talk. Whatever you put inside the parentheses and quotes gets printed out!", "mascot_dialogue": "Hi there! I''m Byte, your coding buddy. Let''s make the computer say something!"}',
 5, 50);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 'Variables: Naming Things', 'variables', 2, 'text_coding',
 '{"intro": "Variables are like labeled boxes where you store information.", "concept": "Use ''let'' to create a variable. Give it a name and a value with the = sign. Like: let myName = ''Alex'';", "mascot_dialogue": "Think of variables like backpacks — you put stuff in them and carry them around your code!"}',
 10, 100);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000001', 'Math Magic', 'math-magic', 3, 'text_coding',
 '{"intro": "Computers are amazing at math! Let''s learn how to do calculations.", "concept": "Use + to add, - to subtract, * to multiply, and / to divide. You can store results in variables!", "mascot_dialogue": "Ready to make the computer your personal calculator? Let''s go!"}',
 10, 100);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000001', 'Making Decisions: If/Else', 'if-else', 4, 'text_coding',
 '{"intro": "Teach your code to make decisions! Like choosing which path to take in a game.", "concept": "An ''if'' statement checks if something is true. If it is, the code inside runs. If not, the ''else'' code runs instead.", "mascot_dialogue": "IF you''re ready to learn this, THEN let''s do it! ELSE... just kidding, you''re totally ready!"}',
 15, 150);

-- Exercises for Hello World lesson
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 1, 'build_scratch',
 '## Say Hello! 👋\n\nUse `console.log()` to print **"Hello, World!"** to the screen.\n\nRemember: the text needs to be inside quotes!',
 '// Write your code below\n',
 'console.log("Hello, World!");',
 '[{"input": "", "expected_output": "Hello, World!", "description": "Should print Hello, World!"}]',
 '["Try typing: console.log()", "Don''t forget the quotes around your text!", "The exact answer is: console.log(\"Hello, World!\")"]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001', 2, 'fill_blank',
 '## Fill in the Blank 🧩\n\nComplete the code to print your favorite color!',
 'console.___("My favorite color is blue");',
 'console.log("My favorite color is blue");',
 '[{"input": "", "expected_output": "My favorite color is blue", "description": "Should print the color message"}]',
 '["What function do we use to print things?", "It starts with ''log''"]',
 15, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000001', 3, 'multiple_choice',
 '## Quick Quiz! 🤔\n\nWhich of these will print "I love coding!" to the screen?',
 '',
 'console.log("I love coding!");',
 '[{"input": "A", "expected_output": "console.log(\"I love coding!\");", "description": "Option A"}, {"input": "B", "expected_output": "print(\"I love coding!\");", "description": "Option B"}, {"input": "C", "expected_output": "echo(\"I love coding!\");", "description": "Option C"}, {"input": "D", "expected_output": "say(\"I love coding!\");", "description": "Option D"}]',
 '["In JavaScript, we use console.log() to print"]',
 10, 5);

-- Exercises for Variables lesson
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000002', 1, 'build_scratch',
 '## Create a Variable! 📦\n\nCreate a variable called `myName` and set it to your name. Then print it using `console.log()`!',
 '// Create your variable here\n\n// Print it below\n',
 'let myName = "Alex";\nconsole.log(myName);',
 '[{"input": "", "expected_output": "*", "description": "Should print a name"}]',
 '["Use ''let'' to create a variable: let variableName = value", "Don''t forget to console.log() your variable!", "Example: let myName = \"Alex\"; console.log(myName);"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000002', 2, 'fix_bug',
 '## Fix the Bug! 🐛\n\nOops! This code has a mistake. Can you find and fix it?',
 'let favoriteFood = "Pizza"\nconsole.log(favoritfood);',
 'let favoriteFood = "Pizza";\nconsole.log(favoriteFood);',
 '[{"input": "", "expected_output": "Pizza", "description": "Should print Pizza"}]',
 '["Look carefully at the variable name — is it spelled the same everywhere?", "JavaScript cares about uppercase and lowercase letters!", "The variable is ''favoriteFood'' but the log says ''favoritfood''"]',
 30, 5);

-- Exercises for Math Magic lesson
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000006', 'b0000000-0000-0000-0000-000000000003', 1, 'build_scratch',
 '## Calculator Time! 🧮\n\nCreate two variables: `apples` with value 5 and `oranges` with value 3.\nThen create a variable called `total` that adds them together.\nPrint the total!',
 '// Create your variables\n\n// Add them together\n\n// Print the result\n',
 'let apples = 5;\nlet oranges = 3;\nlet total = apples + oranges;\nconsole.log(total);',
 '[{"input": "", "expected_output": "8", "description": "Should print 8"}]',
 '["Create variables with let: let apples = 5;", "Use + to add: let total = apples + oranges;", "Don''t forget to console.log(total)!"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000007', 'b0000000-0000-0000-0000-000000000003', 2, 'drag_drop',
 '## Put It In Order! 📐\n\nArrange these code blocks in the right order to calculate and print the area of a rectangle!',
 '',
 'let width = 4;\nlet height = 6;\nlet area = width * height;\nconsole.log(area);',
 '[{"input": "", "expected_output": "24", "description": "Should print 24"}]',
 '["First, create the width and height variables", "Then multiply them to get the area", "Finally, print the result"]',
 25, 5);

-- ═══════════════════════════════════════════════
-- SEED DATA — Logic Lab Course
-- ═══════════════════════════════════════════════

INSERT INTO courses (id, title, description, slug, language, min_grade, max_grade, difficulty, sort_order, is_published, total_lessons, total_xp) VALUES
('a0000000-0000-0000-0000-000000000004', 'Logic Lab: Brain Power!', 'Train your brain with fun puzzles! Learn patterns, logic, and problem-solving.', 'logic-lab', 'logic', 3, 7, 'beginner', 1, TRUE, 4, 400);

-- Lessons for Logic Lab
INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000010', 'a0000000-0000-0000-0000-000000000004', 'Pattern Detective', 'pattern-detective', 1, 'puzzle',
 '{"intro": "Patterns are everywhere — in numbers, shapes, and colors! Let''s learn to spot them.", "concept": "A pattern is something that repeats in a predictable way. Once you find the rule, you can predict what comes next!", "mascot_dialogue": "Hey detective! Ready to crack some pattern codes? Let''s find out what comes next!"}',
 10, 100);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000011', 'a0000000-0000-0000-0000-000000000004', 'If This Then That', 'if-this-then-that', 2, 'puzzle',
 '{"intro": "We use IF-THEN rules every day without even knowing it! Let''s explore conditional logic.", "concept": "Conditional logic is like a rule: IF something is true, THEN something happens. It''s how computers (and our brains!) make decisions.", "mascot_dialogue": "IF you''re ready to think like a computer, THEN let''s dive into some fun logic puzzles!"}',
 10, 100);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000012', 'a0000000-0000-0000-0000-000000000004', 'Step by Step', 'step-by-step', 3, 'puzzle',
 '{"intro": "Computers follow instructions in a specific order. Let''s practice putting things in the right order!", "concept": "An algorithm is just a fancy word for a set of steps in the right order. Like a recipe — if you mix up the steps, you get a mess!", "mascot_dialogue": "Order matters! Imagine putting on your shoes before your socks... let''s make sure our steps make sense!"}',
 10, 100);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000013', 'a0000000-0000-0000-0000-000000000004', 'True or False?', 'true-or-false', 4, 'puzzle',
 '{"intro": "In the world of logic, everything is either TRUE or FALSE. Let''s learn about boolean logic!", "concept": "Boolean logic uses AND and OR to combine true/false statements. With AND, both must be true. With OR, only one needs to be true.", "mascot_dialogue": "TRUE or FALSE: you''re going to love this lesson? I''ll say TRUE! Let''s explore AND and OR logic!"}',
 10, 100);

-- Exercises for Pattern Detective (Lesson 1)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000020', 'b0000000-0000-0000-0000-000000000010', 1, 'pattern_match',
 '## What Comes Next? 🔢\n\nLook at this number pattern carefully.\n\nCan you figure out what number comes next?',
 '["2","4","6","8"]',
 '10',
 '[{"input":"A","expected_output":"10","description":"10"},{"input":"B","expected_output":"12","description":"12"},{"input":"C","expected_output":"9","description":"9"},{"input":"D","expected_output":"7","description":"7"}]',
 '["Look at how much each number grows","Each number is 2 more than the last one"]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000021', 'b0000000-0000-0000-0000-000000000010', 2, 'pattern_match',
 '## Pattern Spotter! 🌟\n\nThese shapes follow a pattern.\n\nWhat shape comes next?',
 '["⭐","🌙","⭐","🌙","⭐"]',
 '🌙',
 '[{"input":"A","expected_output":"🌙","description":"🌙"},{"input":"B","expected_output":"⭐","description":"⭐"},{"input":"C","expected_output":"☀️","description":"☀️"},{"input":"D","expected_output":"💫","description":"💫"}]',
 '["The pattern keeps switching between two shapes","Star, moon, star, moon..."]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000022', 'b0000000-0000-0000-0000-000000000010', 3, 'multiple_choice',
 '## What''s the Rule? 🧠\n\nLook at this pattern: **3, 6, 9, 12, 15**\n\nWhich rule describes this pattern?',
 '',
 'Add 3 each time',
 '[{"input":"A","expected_output":"Add 3 each time","description":"Add 3 each time"},{"input":"B","expected_output":"Multiply by 2","description":"Multiply by 2"},{"input":"C","expected_output":"Add 5 each time","description":"Add 5 each time"},{"input":"D","expected_output":"Subtract 1 each time","description":"Subtract 1 each time"}]',
 '["Look at the difference between each pair of numbers","3 to 6 is +3, 6 to 9 is +3..."]',
 25, 5);

-- Exercises for If This Then That (Lesson 2)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000023', 'b0000000-0000-0000-0000-000000000011', 1, 'multiple_choice',
 '## Think It Through! 🌧️\n\nHere''s a rule:\n\n**IF** it is raining, **THEN** I take an umbrella.\n\nIt''s raining outside. What do you do?',
 '',
 'Take an umbrella',
 '[{"input":"A","expected_output":"Take an umbrella","description":"Take an umbrella"},{"input":"B","expected_output":"Wear sunglasses","description":"Wear sunglasses"},{"input":"C","expected_output":"Go swimming","description":"Go swimming"},{"input":"D","expected_output":"Do nothing","description":"Do nothing"}]',
 '["Read the IF rule carefully","The rule says: IF raining THEN umbrella"]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000024', 'b0000000-0000-0000-0000-000000000011', 2, 'multiple_choice',
 '## Logic Detective! 🐕\n\n**Rule 1:** IF the dog is hungry, THEN feed the dog.\n**Rule 2:** IF the dog is tired, THEN let the dog sleep.\n\nThe dog is hungry AND tired. What do you do FIRST?',
 '',
 'Feed the dog',
 '[{"input":"A","expected_output":"Feed the dog","description":"Feed the dog"},{"input":"B","expected_output":"Let the dog sleep","description":"Let the dog sleep"},{"input":"C","expected_output":"Take the dog for a walk","description":"Take the dog for a walk"},{"input":"D","expected_output":"Give the dog a bath","description":"Give the dog a bath"}]',
 '["Both rules apply! Think about which need is more urgent","A hungry pet needs food before sleep"]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000025', 'b0000000-0000-0000-0000-000000000011', 3, 'fill_blank',
 '## Complete the Rule! ✏️\n\nFill in the blanks to complete these IF-THEN rules!',
 'IF it is dark outside, THEN turn on the ___.\nIF you are ___, THEN drink some water.',
 'lights,thirsty',
 '[{"input":"0","expected_output":"lights,lamp,light","description":"Something that makes light"},{"input":"1","expected_output":"thirsty,dehydrated","description":"How you feel when you need water"}]',
 '["What do you turn on when it''s dark?","What feeling makes you want to drink water?"]',
 25, 5);

-- Exercises for Step by Step (Lesson 3)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000026', 'b0000000-0000-0000-0000-000000000012', 1, 'sequence_order',
 '## Make a Sandwich! 🥪\n\nPut these steps in the right order to make a peanut butter sandwich!',
 '[{"id":"3","text":"Put peanut butter on the bread"},{"id":"1","text":"Get two slices of bread"},{"id":"4","text":"Put the slices together"},{"id":"2","text":"Open the peanut butter jar"}]',
 '["1","2","3","4"]',
 '[]',
 '["What do you need to do before you can spread?","You need bread first!","Then open the jar, spread, and close"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000027', 'b0000000-0000-0000-0000-000000000012', 2, 'sequence_order',
 '## Morning Routine! 🌅\n\nPut these morning steps in a logical order!',
 '[{"id":"2","text":"Get dressed"},{"id":"4","text":"Walk to school"},{"id":"1","text":"Wake up and get out of bed"},{"id":"3","text":"Eat breakfast"}]',
 '["1","2","3","4"]',
 '[]',
 '["What''s the very first thing you do?","You need to be dressed before breakfast","Going to school is the last step"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000028', 'b0000000-0000-0000-0000-000000000012', 3, 'drag_drop',
 '## Draw a Face! 🎨\n\nArrange these drawing steps in the right order to draw a smiley face!',
 '[{"id":"3","text":"Draw a smile"},{"id":"1","text":"Draw a big circle for the head"},{"id":"4","text":"Color it in yellow"},{"id":"2","text":"Add two dots for eyes"}]',
 '["1","2","3","4"]',
 '[]',
 '["Start with the biggest shape","You need the face before adding details","Eyes before smile, then color last!"]',
 30, 5);

-- Exercises for True or False? (Lesson 4)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000029', 'b0000000-0000-0000-0000-000000000013', 1, 'multiple_choice',
 '## AND Logic! 🤝\n\nFor this to be TRUE, **BOTH** parts must be true:\n\n**"The sky is blue AND fish can fly"**\n\nIs this TRUE or FALSE?',
 '',
 'FALSE — fish can''t fly!',
 '[{"input":"A","expected_output":"FALSE — fish can''t fly!","description":"FALSE — fish can''t fly!"},{"input":"B","expected_output":"TRUE — both are true","description":"TRUE — both are true"},{"input":"C","expected_output":"TRUE — one is enough","description":"TRUE — one is enough"}]',
 '["With AND, both parts need to be true","Is it true that fish can fly?"]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000030', 'b0000000-0000-0000-0000-000000000013', 2, 'multiple_choice',
 '## OR Logic! 🔀\n\nFor this to be TRUE, **at least one** part must be true:\n\n**"Dogs have four legs OR cats can talk"**\n\nIs this TRUE or FALSE?',
 '',
 'TRUE — dogs DO have four legs!',
 '[{"input":"A","expected_output":"TRUE — dogs DO have four legs!","description":"TRUE — dogs DO have four legs!"},{"input":"B","expected_output":"FALSE — cats can''t talk","description":"FALSE — cats can''t talk"},{"input":"C","expected_output":"FALSE — both must be true","description":"FALSE — both must be true"}]',
 '["With OR, only one part needs to be true","Do dogs have four legs?"]',
 25, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000031', 'b0000000-0000-0000-0000-000000000013', 3, 'pattern_match',
 '## Logic Pattern! 🧩\n\nLook at this pattern of TRUE and FALSE:\n\nWhat comes next?',
 '["TRUE","FALSE","TRUE","FALSE","TRUE"]',
 'FALSE',
 '[{"input":"A","expected_output":"FALSE","description":"FALSE"},{"input":"B","expected_output":"TRUE","description":"TRUE"},{"input":"C","expected_output":"MAYBE","description":"MAYBE"}]',
 '["The pattern alternates between two values","TRUE, FALSE, TRUE, FALSE..."]',
 25, 5);

-- ═══════════════════════════════════════════════
-- SEED DATA — Puzzle Quest Course
-- ═══════════════════════════════════════════════

INSERT INTO courses (id, title, description, slug, language, min_grade, max_grade, difficulty, sort_order, is_published, total_lessons, total_xp) VALUES
('a0000000-0000-0000-0000-000000000005', 'Puzzle Quest: Level Up!', 'Take on harder logic challenges! Master loops, debugging, and variables.', 'puzzle-quest', 'logic', 4, 7, 'intermediate', 2, TRUE, 4, 500);

-- Lessons for Puzzle Quest
INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000014', 'a0000000-0000-0000-0000-000000000005', 'Loop Thinking', 'loop-thinking', 1, 'puzzle',
 '{"intro": "Loops are one of the most powerful ideas in computing — doing something over and over!", "concept": "A loop repeats a set of instructions a certain number of times. Instead of writing the same thing 100 times, you just say: repeat 100 times!", "mascot_dialogue": "Why do something once when you can loop it? Let''s learn to think in circles... I mean loops!"}',
 12, 125);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000015', 'a0000000-0000-0000-0000-000000000005', 'Debugging Detective', 'debugging-detective', 2, 'puzzle',
 '{"intro": "Bugs are mistakes in instructions. Every coder needs to be a great detective to find and fix them!", "concept": "Debugging means finding what''s wrong and fixing it. Look at each step carefully — is it in the right order? Is anything missing? Is anything wrong?", "mascot_dialogue": "Time to put on your detective hat! Every great coder is also a great bug finder. Let''s investigate!"}',
 12, 125);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000016', 'a0000000-0000-0000-0000-000000000005', 'Variables in Real Life', 'variables-real-life', 3, 'puzzle',
 '{"intro": "Variables are like labeled boxes that hold information. You can change what''s inside anytime!", "concept": "A variable has a name (the label) and a value (what''s inside). You can put new values in, change them, or use them in calculations.", "mascot_dialogue": "Think of variables like your backpack — you can put things in, take things out, and swap things around!"}',
 12, 125);

INSERT INTO lessons (id, course_id, title, slug, sort_order, lesson_type, content_json, estimated_minutes, xp_reward) VALUES
('b0000000-0000-0000-0000-000000000017', 'a0000000-0000-0000-0000-000000000005', 'Combine & Conquer', 'combine-and-conquer', 4, 'puzzle',
 '{"intro": "Now it''s time to combine everything you''ve learned into super challenges!", "concept": "Real problem-solving uses patterns, logic, loops, variables, and debugging all together. The more tools you have, the more you can solve!", "mascot_dialogue": "This is the final challenge! Use ALL your brain power — patterns, logic, variables, and more. You''ve got this!"}',
 15, 125);

-- Exercises for Loop Thinking (Lesson 1)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000032', 'b0000000-0000-0000-0000-000000000014', 1, 'pattern_match',
 '## Repeat After Me! 🔄\n\nThis pattern repeats in groups of 3.\n\nWhat comes next?',
 '["🔴","🟢","🔵","🔴","🟢","🔵","🔴","🟢"]',
 '🔵',
 '[{"input":"A","expected_output":"🔵","description":"🔵"},{"input":"B","expected_output":"🔴","description":"🔴"},{"input":"C","expected_output":"🟢","description":"🟢"},{"input":"D","expected_output":"🟡","description":"🟡"}]',
 '["The pattern repeats every 3 items","Red, green, blue, red, green, blue..."]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000033', 'b0000000-0000-0000-0000-000000000014', 2, 'multiple_choice',
 '## How Many Times? 🔢\n\nImagine a robot follows this instruction:\n\n**"Take 1 step forward. Repeat 5 times."**\n\nHow many steps does the robot take in total?',
 '',
 '5 steps',
 '[{"input":"A","expected_output":"5 steps","description":"5 steps"},{"input":"B","expected_output":"1 step","description":"1 step"},{"input":"C","expected_output":"10 steps","description":"10 steps"},{"input":"D","expected_output":"6 steps","description":"6 steps"}]',
 '["The robot takes 1 step each time","It repeats 5 times total"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000034', 'b0000000-0000-0000-0000-000000000014', 3, 'sequence_order',
 '## Unroll the Loop! 📜\n\nA robot says: **"Say hello 3 times"**\n\nPut the steps in order to show what the robot actually does!',
 '[{"id":"2","text":"Say: Hello! (2nd time)"},{"id":"3","text":"Say: Hello! (3rd time)"},{"id":"1","text":"Say: Hello! (1st time)"}]',
 '["1","2","3"]',
 '[]',
 '["The robot says hello from first to last","1st, 2nd, 3rd — that''s the order!"]',
 30, 5);

-- Exercises for Debugging Detective (Lesson 2)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000035', 'b0000000-0000-0000-0000-000000000015', 1, 'multiple_choice',
 '## Find the Bug! 🐛\n\nSomeone wrote instructions to make hot chocolate:\n\n1. Boil water\n2. Pour water in cup\n3. Drink the hot chocolate\n4. Add chocolate powder\n\nWhat''s wrong with these instructions?',
 '',
 'Steps 3 and 4 are in the wrong order',
 '[{"input":"A","expected_output":"Steps 3 and 4 are in the wrong order","description":"Steps 3 and 4 are in the wrong order"},{"input":"B","expected_output":"Step 1 should be last","description":"Step 1 should be last"},{"input":"C","expected_output":"Nothing is wrong","description":"Nothing is wrong"},{"input":"D","expected_output":"There should be 5 steps","description":"There should be 5 steps"}]',
 '["Read the steps in order — does the sequence make sense?","Can you drink something before adding the flavor?"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000036', 'b0000000-0000-0000-0000-000000000015', 2, 'sequence_order',
 '## Fix the Recipe! 🍪\n\nThese cookie-baking steps are mixed up. Put them in the right order!',
 '[{"id":"3","text":"Mix the ingredients together"},{"id":"5","text":"Let cookies cool down"},{"id":"1","text":"Gather flour, sugar, eggs, and butter"},{"id":"4","text":"Put dough in the oven"},{"id":"2","text":"Measure the right amounts"}]',
 '["1","2","3","4","5"]',
 '[]',
 '["First gather, then measure","Mix comes after measuring","Oven before cooling!"]',
 35, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000037', 'b0000000-0000-0000-0000-000000000015', 3, 'multiple_choice',
 '## Spot the Mistake! 🔍\n\nA robot follows these rules to sort fruit:\n\n**IF** the fruit is red, put it in Box A.\n**IF** the fruit is round, put it in Box B.\n\nA red apple arrives. The robot puts it in BOTH boxes!\n\nWhat''s the problem?',
 '',
 'The rules overlap — a red apple is both red AND round',
 '[{"input":"A","expected_output":"The rules overlap — a red apple is both red AND round","description":"The rules overlap — a red apple is both red AND round"},{"input":"B","expected_output":"The robot is broken","description":"The robot is broken"},{"input":"C","expected_output":"Apples should go in Box C","description":"Apples should go in Box C"}]',
 '["Think about what makes a red apple special","Can something be red AND round at the same time?"]',
 30, 5);

-- Exercises for Variables in Real Life (Lesson 3)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000038', 'b0000000-0000-0000-0000-000000000016', 1, 'multiple_choice',
 '## What''s in the Box? 📦\n\nImagine a box labeled **"myPet"**.\n\nFirst, you put **"cat"** in the box.\nThen, you replace it with **"dog"**.\n\nWhat''s in the box now?',
 '',
 'dog',
 '[{"input":"A","expected_output":"dog","description":"dog"},{"input":"B","expected_output":"cat","description":"cat"},{"input":"C","expected_output":"cat and dog","description":"cat and dog"},{"input":"D","expected_output":"The box is empty","description":"The box is empty"}]',
 '["When you replace something, the old thing is gone","The last thing you put in is what stays"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000039', 'b0000000-0000-0000-0000-000000000016', 2, 'fill_blank',
 '## Track the Value! 📊\n\nFollow along and fill in what each box contains after each step!',
 'Box A starts with: 5\nWe add 3 to Box A.\nBox A now contains: ___\n\nBox B starts with: "hello"\nWe change Box B to "world".\nBox B now contains: ___',
 '8,world',
 '[{"input":"0","expected_output":"8","description":"5 + 3"},{"input":"1","expected_output":"world","description":"Replaced value"}]',
 '["For Box A: 5 + 3 = ?","For Box B: the old value is replaced completely"]',
 30, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000040', 'b0000000-0000-0000-0000-000000000016', 3, 'multiple_choice',
 '## The Swap Puzzle! 🔄\n\nYou have:\n- **Box A** = "apple"\n- **Box B** = "banana"\n\nYou do these steps:\n1. Put Box A''s value into a **Temp Box**\n2. Put Box B''s value into Box A\n3. Put Temp Box''s value into Box B\n\nWhat''s in Box A and Box B now?',
 '',
 'Box A = "banana", Box B = "apple"',
 '[{"input":"A","expected_output":"Box A = \"banana\", Box B = \"apple\"","description":"A=banana, B=apple"},{"input":"B","expected_output":"Box A = \"apple\", Box B = \"banana\"","description":"A=apple, B=banana (no change)"},{"input":"C","expected_output":"Both boxes have \"apple\"","description":"Both have apple"},{"input":"D","expected_output":"Both boxes have \"banana\"","description":"Both have banana"}]',
 '["Follow each step carefully","Step 1: Temp = apple. Step 2: A = banana. Step 3: B = apple"]',
 35, 5);

-- Exercises for Combine & Conquer (Lesson 4)
INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000041', 'b0000000-0000-0000-0000-000000000017', 1, 'pattern_match',
 '## Tricky Pattern! 🌀\n\nThis pattern uses multiplication!\n\nWhat comes next?',
 '["1","2","4","8","16"]',
 '32',
 '[{"input":"A","expected_output":"32","description":"32"},{"input":"B","expected_output":"24","description":"24"},{"input":"C","expected_output":"20","description":"20"},{"input":"D","expected_output":"18","description":"18"}]',
 '["Each number is related to the one before it","Try multiplying each number by 2"]',
 35, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000042', 'b0000000-0000-0000-0000-000000000017', 2, 'sequence_order',
 '## Plan a Party! 🎉\n\nYou''re planning a surprise birthday party. Put these steps in the best order!',
 '[{"id":"4","text":"Hide and yell SURPRISE!"},{"id":"2","text":"Send invitations to friends"},{"id":"5","text":"Eat cake and have fun"},{"id":"1","text":"Decide on a date and place"},{"id":"3","text":"Decorate the room and set up food"}]',
 '["1","2","3","4","5"]',
 '[]',
 '["What do you need to decide before inviting people?","Decorations come before the surprise!","The party happens last"]',
 35, 5);

INSERT INTO exercises (id, lesson_id, sort_order, type, instructions_md, starter_code, solution_code, test_cases_json, hints_json, xp_reward, hint_xp_cost) VALUES
('c0000000-0000-0000-0000-000000000043', 'b0000000-0000-0000-0000-000000000017', 3, 'multiple_choice',
 '## Super Brain Challenge! 🧠⚡\n\n**Variable:** score = 10\n**Rule:** IF score > 5 AND score < 20, THEN you win a prize!\n\nDoes the player win a prize?',
 '',
 'YES — 10 is greater than 5 AND less than 20!',
 '[{"input":"A","expected_output":"YES — 10 is greater than 5 AND less than 20!","description":"YES — score is between 5 and 20"},{"input":"B","expected_output":"NO — score is too low","description":"NO — score is too low"},{"input":"C","expected_output":"NO — score is too high","description":"NO — score is too high"},{"input":"D","expected_output":"MAYBE — we need more info","description":"MAYBE — we need more info"}]',
 '["Check both conditions: is 10 > 5? Is 10 < 20?","Both must be true for AND logic"]',
 35, 5);

-- ═══════════════════════════════════════════════
-- SEED DATA — New Badges for Logic Courses
-- ═══════════════════════════════════════════════

INSERT INTO badges (slug, title, description, icon_url, rarity, condition_json) VALUES
('pattern-pro', 'Pattern Pro', 'Complete 10 pattern exercises', '🧩', 'rare', '{"type": "exercise_type_complete", "exercise_type": "pattern_match", "count": 10}'),
('logic-master', 'Logic Master', 'Complete the Logic Lab course', '🧠', 'epic', '{"type": "course_complete_specific", "course_slug": "logic-lab"}'),
('puzzle-champion', 'Puzzle Champion', 'Complete Puzzle Quest', '🏅', 'legendary', '{"type": "course_complete_specific", "course_slug": "puzzle-quest"}');
