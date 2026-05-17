exports.render =
    function (req, res) {
        if (req.session.lastVisit) {
            console.log(req.session.lastVisit);
        }
        req.session.lastVisit = new Date();
        
        const name = 'My Name: Corey Potts';
        
        const headerTitle = 'The MEAN Stack';
        
        const definitions = [
            {
                term: 'MongoDB',
                definition: 'MongoDB is a NoSQL document-oriented database that stores data in flexible JSON-like documents for scalable applications.'
            },
            {
                term: 'Express',
                definition: 'Express is a minimal and flexible web application framework for Node.js that simplifies building APIs and web applications.'
            },
            {
                term: 'Angular',
                definition: 'Angular is a TypeScript-based open-source web application framework for building dynamic single page applications with rich features.'
            },
            {
                term: 'Node.js',
                definition: 'Node.js is an open-source JavaScript runtime environment that allows executing JavaScript code outside the web browser.'
            }
        ];
        
        res.render('index', { 
            name: name,
            headerTitle: headerTitle,
            definitions: definitions
        });
    };