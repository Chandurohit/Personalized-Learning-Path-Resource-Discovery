-- Add sample learning resources for different streams and subjects
INSERT INTO public.learning_resources (title, description, content_type, subject, difficulty_level, url, tags) VALUES
-- Science Stream Resources
('Introduction to Physics', 'Comprehensive guide to fundamental physics concepts including motion, forces, and energy', 'pdf', 'Physics', 'beginner', 'https://example.com/physics-intro', ARRAY['mechanics', 'fundamentals', 'science']),
('Organic Chemistry Basics', 'Essential organic chemistry principles and reaction mechanisms', 'video', 'Chemistry', 'intermediate', 'https://example.com/organic-chem', ARRAY['chemistry', 'reactions', 'molecules']),
('Cell Biology Study Guide', 'Complete overview of cell structure, function, and processes', 'article', 'Biology', 'beginner', 'https://example.com/cell-biology', ARRAY['biology', 'cells', 'life-science']),
('Advanced Calculus Problems', 'Practice problems for differential and integral calculus', 'quiz', 'Mathematics', 'advanced', 'https://example.com/calculus-quiz', ARRAY['math', 'calculus', 'practice']),

-- Commerce Stream Resources  
('Accounting Fundamentals', 'Basic principles of financial and managerial accounting', 'pdf', 'Accountancy', 'beginner', 'https://example.com/accounting', ARRAY['accounting', 'finance', 'business']),
('Microeconomics Explained', 'Understanding supply, demand, and market structures', 'video', 'Economics', 'intermediate', 'https://example.com/microecon', ARRAY['economics', 'markets', 'theory']),
('Business Studies Overview', 'Introduction to management, marketing, and operations', 'article', 'Business Studies', 'beginner', 'https://example.com/business', ARRAY['business', 'management', 'entrepreneurship']),

-- Arts Stream Resources
('English Literature Analysis', 'Critical analysis techniques for prose, poetry, and drama', 'pdf', 'English', 'intermediate', 'https://example.com/literature', ARRAY['english', 'literature', 'analysis']),
('World History Timeline', 'Comprehensive timeline of major historical events and movements', 'article', 'History', 'beginner', 'https://example.com/history', ARRAY['history', 'world-events', 'timeline']),
('Political Science Concepts', 'Key concepts in political theory and comparative politics', 'video', 'Political Science', 'intermediate', 'https://example.com/polisci', ARRAY['politics', 'government', 'theory']),
('Introduction to Psychology', 'Basic psychological principles and human behavior patterns', 'article', 'Psychology', 'beginner', 'https://example.com/psychology', ARRAY['psychology', 'behavior', 'mind']),

-- Computer Science Stream Resources
('Data Structures and Algorithms', 'Essential data structures with algorithm implementations', 'pdf', 'Computer Science', 'advanced', 'https://example.com/dsa', ARRAY['programming', 'algorithms', 'cs']),
('Web Development Bootcamp', 'Full-stack web development with modern frameworks', 'video', 'Computer Science', 'intermediate', 'https://example.com/webdev', ARRAY['web', 'javascript', 'fullstack']),
('Database Design Principles', 'Relational database design and SQL fundamentals', 'article', 'Computer Science', 'intermediate', 'https://example.com/database', ARRAY['sql', 'database', 'design']);
