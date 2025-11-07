const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// College cutoff data from the images
const collegeCutoffs = {
    'E040': {
        name: 'Hira Sugar Institute of Technology, Belagavi District',
        branches: {
            'CE': { '1G': null, '1K': null, '1R': null, '2AG': null, '2AK': null, '2AR': null, '2BG': null, '2BK': null, '2BR': null, '3AG': null, '3AK': null, '3AR': null, '3BG': null, '3BK': null, '3BR': null, 'GM': null, 'GMK': null, 'GMR': null, 'SCG': null, 'SCK': null, 'SCR': null, 'STG': null },
            'CS': { '1G': 51336, '1K': null, '1R': null, '2AG': 52238, '2AK': null, '2AR': 54587, '2BG': 54019, '2BK': null, '2BR': null, '3AG': 57326, '3AK': null, '3AR': 59529, '3BG': 39151, '3BK': null, '3BR': null, 'GM': 38931, 'GMK': 41813, 'GMR': 42656, 'SCG': 90895, 'SCK': 110502, 'SCR': 99055, 'STG': 68582 },
            'EC': { '1G': 59388, '1K': 78070, '1R': 72917, '2AG': 64148, '2AK': null, '2AR': null, '2BG': 68312, '2BK': null, '2BR': null, '3AG': null, '3AK': null, '3AR': null, '3BG': 36397, '3BK': null, '3BR': null, 'GM': 55701, 'GMK': null, 'GMR': 57201, 'SCG': 12872, 'SCK': null, 'SCR': null, 'STG': null },
            'EE': { '1G': null, '1K': null, '1R': null, '2AG': 105462, '2AK': 110562, '2AR': 39656, '2BG': 116043, '2BK': null, '2BR': null, '3AG': 92812, '3AK': null, '3AR': null, '3BG': 91382, '3BK': null, '3BR': null, 'GM': 91051, 'GMK': null, 'GMR': 105777, 'SCG': 143546, 'SCK': null, 'SCR': 158136, 'STG': 11851 },
            'ME': { '1G': null, '1K': null, '1R': null, '2AG': null, '2AK': null, '2AR': null, '2BG': null, '2BK': null, '2BR': null, '3AG': null, '3AK': null, '3AR': null, '3BG': null, '3BK': null, '3BR': null, 'GM': 174294, 'GMK': null, 'GMR': null, 'SCG': null, 'SCK': null, 'SCR': null, 'STG': null }
        }
    },
    'E037': {
        name: 'K.L.S. Gogte Institute of Technology, Belgaum',
        branches: {
            'AE': { '1G': 31858, '1K': null, '1R': null, '2AG': 36683, '2AK': 66922, '2AR': 41949, '2BG': null, '2BK': null, '2BR': null, '3AG': 55316, '3AK': null, '3AR': null, '3BG': 48368, '3BK': null, '3BR': null, 'GM': 39419, 'GMK': 53721, 'GMR': 51849, 'SCG': 85771, 'SCK': null, 'SCR': null, 'STG': null },
            'CE': { '1G': 35728, '1K': null, '1R': null, '2AG': 34006, '2AK': 52476, '2AR': 49629, '2BG': null, '2BK': null, '2BR': null, '3AG': 39582, '3AK': null, '3AR': null, '3BG': 76336, '3BK': null, '3BR': null, 'GM': 51383, 'GMK': 74803, 'GMR': 58144, 'SCG': 106123, 'SCK': null, 'SCR': 131198, 'STG': 96910 },
            'CS': { '1G': 12761, '1K': null, '1R': null, '2AG': 11999, '2AK': 12391, '2AR': 13149, '2BG': 12705, '2BK': null, '2BR': null, '3AG': 9861, '3AK': null, '3AR': 14893, '3BG': 9351, '3BK': null, '3BR': null, 'GM': 12271, 'GMK': 9044, 'GMR': 9812, 'SCG': 11185, 'SCK': 35157, 'SCR': 39633, 'STG': 36037 },
            'EC': { '1G': 21827, '1K': null, '1R': 22436, '2AG': 19210, '2AK': 21337, '2AR': 27349, '2BG': 26370, '2BK': null, '2BR': 27839, '3AG': 21199, '3AK': null, '3AR': null, '3BG': 18402, '3BK': null, '3BR': 20394, 'GM': 10388, 'GMK': 17702, 'GMR': 17175, 'SCG': 70813, 'SCK': 77407, 'SCR': 99918, 'STG': 90513 },
            'EE': { '1G': 40535, '1K': 72322, '1R': null, '2AG': 35581, '2AK': 38917, '2AR': 38434, '2BG': null, '2BK': null, '2BR': null, '3AG': 35903, '3AK': null, '3AR': null, '3BG': 52718, '3BK': null, '3BR': null, 'GM': 18707, 'GMK': null, 'GMR': 38457, 'SCG': 74521, 'SCK': null, 'SCR': 93265, 'STG': 65555 },
            'IE': { '1G': 18869, '1K': null, '1R': null, '2AG': 14200, '2AK': 17913, '2AR': 15510, '2BG': 26088, '2BK': null, '2BR': null, '3AG': 15746, '3AK': null, '3AR': null, '3BG': 31676, '3BK': null, '3BR': null, 'GM': 13653, 'GMK': 14852, 'GMR': null, 'SCG': 62098, 'SCK': 62590, 'SCR': null, 'STG': null },
            'ME': { '1G': 30789, '1K': null, '1R': null, '2AG': 13889, '2AK': null, '2AR': 119474, '2BG': 75882, '2BK': null, '2BR': null, '3AG': 18952, '3AK': null, '3AR': null, '3BG': 81895, '3BK': 108113, '3BR': null, 'GM': 74015, 'GMK': 67848, 'GMR': 101100, 'SCG': 57434, 'SCK': null, 'SCR': 167053, 'STG': 26024 }
        }
    }
};

// Category code mapping
const categoryMapping = {
    'general': 'GM',
    'general-kannada': 'GMK',
    'general-rural': 'GMR',
    '1g': '1G',
    '1k': '1K',
    '1r': '1R',
    '2ag': '2AG',
    '2ak': '2AK',
    '2ar': '2AR',
    '2bg': '2BG',
    '2bk': '2BK',
    '2br': '2BR',
    '3ag': '3AG',
    '3ak': '3AK',
    '3ar': '3AR',
    '3bg': '3BG',
    '3bk': '3BK',
    '3br': '3BR',
    'scg': 'SCG',
    'sck': 'SCK',
    'scr': 'SCR',
    'stg': 'STG'
};

// Branch code mapping
const branchMapping = {
    'computer-science': 'CS',
    'electronics': 'EC',
    'electrical': 'EE',
    'mechanical': 'ME',
    'civil': 'CE',
    'aerospace': 'AE',
    'industrial': 'IE'
};

// Prediction engine using if-else logic to find best match
function findBestAllotment(rank, category, branch) {
    const categoryCode = categoryMapping[category.toLowerCase()] || 'GM';
    const branchCode = branchMapping[branch.toLowerCase()];
    
    if (!branchCode) {
        return null;
    }

    let bestMatch = null;
    let bestDifference = Infinity;

    // Loop through all colleges
    for (const [collegeCode, collegeData] of Object.entries(collegeCutoffs)) {
        // Check if the branch exists in this college
        if (collegeData.branches[branchCode]) {
            const cutoff = collegeData.branches[branchCode][categoryCode];
            
            // If-else logic for finding best allotment
            if (cutoff === null) {
                // No cutoff data available - skip
                continue;
            } else if (rank <= cutoff) {
                // Rank is eligible for this college
                const difference = cutoff - rank;
                
                // Find the college with closest cutoff (most likely allotment)
                if (difference < bestDifference) {
                    bestDifference = difference;
                    bestMatch = {
                        collegeCode: collegeCode,
                        collegeName: collegeData.name,
                        branch: branchCode,
                        branchFull: getBranchFullName(branchCode),
                        category: categoryCode,
                        cutoff: cutoff,
                        userRank: rank,
                        difference: difference,
                        status: 'Allotted'
                    };
                }
            }
        }
    }

    return bestMatch;
}

// Helper function to get full branch name
function getBranchFullName(code) {
    const names = {
        'CS': 'Computer Science Engineering',
        'EC': 'Electronics and Communication Engineering',
        'EE': 'Electrical and Electronics Engineering',
        'ME': 'Mechanical Engineering',
        'CE': 'Civil Engineering',
        'AE': 'Aerospace Engineering',
        'IE': 'Industrial Engineering'
    };
    return names[code] || code;
}

// Helper function to get full category name
function getCategoryFullName(code) {
    const names = {
        'GM': 'General Merit',
        'GMK': 'General Merit (Kannada Medium)',
        'GMR': 'General Merit (Rural)',
        '1G': 'Category 1 - General',
        '1K': 'Category 1 - Kannada Medium',
        '1R': 'Category 1 - Rural',
        '2AG': 'Category 2A - General',
        '2AK': 'Category 2A - Kannada Medium',
        '2AR': 'Category 2A - Rural',
        '2BG': 'Category 2B - General',
        '2BK': 'Category 2B - Kannada Medium',
        '2BR': 'Category 2B - Rural',
        '3AG': 'Category 3A - General',
        '3AK': 'Category 3A - Kannada Medium',
        '3AR': 'Category 3A - Rural',
        '3BG': 'Category 3B - General',
        '3BK': 'Category 3B - Kannada Medium',
        '3BR': 'Category 3B - Rural',
        'SCG': 'Scheduled Caste (General)',
        'SCK': 'Scheduled Caste (Kannada Medium)',
        'SCR': 'Scheduled Caste (Rural)',
        'STG': 'Scheduled Tribe (General)'
    };
    return names[code] || code;
}

// Mock database for seat allotments - storing candidate basic info
const candidateDatabase = {
    'KCET2025001': {
        name: 'Rajesh Kumar',
        dob: '2006-05-15'
    },
    'KCET2025002': {
        name: 'Priya Sharma',
        dob: '2006-08-22'
    },
    'KCET2025003': {
        name: 'Arjun Reddy',
        dob: '2006-03-10'
    },
    'KCET2025004': {
        name: 'Sneha Patil',
        dob: '2006-01-15'
    },
    'KCET2025005': {
        name: 'Kiran Gowda',
        dob: '2006-07-20'
    },
    'KCET2025006': {
        name: 'Anjali Desai',
        dob: '2006-09-12'
    },
    'KCET2025007': {
        name: 'Vikram Rao',
        dob: '2006-04-25'
    },
    'KCET2025008': {
        name: 'Divya Nair',
        dob: '2006-11-08'
    }
};

// Statistics data
const statistics = {
    round1Engineering: {
        totalSeats: 151436,
        seatsAllotted: 125813,
        vacantSeats: 25438
    },
    round2Engineering: {
        totalSeats: 151437,
        seatsAllotted: 148045,
        vacantSeats: 30350
    }
};

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Check allotment route
app.post('/check-allotment', (req, res) => {
    const { cetNumber, rank, courseType, category } = req.body;
    
    // Validate input - check all fields are provided
    if (!cetNumber || !rank || !courseType || !category) {
        return res.render('result', {
            error: 'Please fill all required fields',
            allotment: null
        });
    }

    // Trim whitespace from CET number
    const cleanCetNumber = cetNumber.trim().toUpperCase();

    // Check if CET number exists in database
    const candidate = candidateDatabase[cleanCetNumber];

    if (!candidate) {
        return res.render('result', {
            error: `No candidate found for CET Number: ${cleanCetNumber}. Please verify your CET number and try again.`,
            allotment: null
        });
    }

    // Convert rank to integer and validate
    const userRank = parseInt(rank);
    if (isNaN(userRank) || userRank < 1) {
        return res.render('result', {
            error: 'Please enter a valid KCET rank (positive number)',
            allotment: null
        });
    }

    // Verify course type is engineering (only engineering supported with current data)
    if (courseType.toLowerCase() !== 'engineering') {
        return res.render('result', {
            error: 'Currently only Engineering course data is available. Please select Engineering.',
            allotment: null
        });
    }

    // Get category code for verification
    const categoryCode = categoryMapping[category.toLowerCase()] || category.toUpperCase();
    
    // Get full category name for display
    const categoryFullName = getCategoryFullName(categoryCode);

    // Find best allotment based on rank and category
    // Check both CS and EC branches first (priority branches)
    let bestAllotment = null;
    let selectedBranch = null;

    // Try Computer Science first
    const csAllotment = findBestAllotment(userRank, category, 'computer-science');
    if (csAllotment) {
        bestAllotment = csAllotment;
        selectedBranch = 'Computer Science Engineering';
    }

    // Try Electronics and Communication
    const ecAllotment = findBestAllotment(userRank, category, 'electronics');
    
    // If both available, choose the one with better (higher) cutoff rank (more competitive)
    if (csAllotment && ecAllotment) {
        // Higher cutoff rank means more competitive/better college
        if (ecAllotment.cutoff > csAllotment.cutoff) {
            bestAllotment = ecAllotment;
            selectedBranch = 'Electronics and Communication Engineering';
        }
    } else if (ecAllotment && !csAllotment) {
        bestAllotment = ecAllotment;
        selectedBranch = 'Electronics and Communication Engineering';
    }

    // Try other branches if no CS or EC match
    if (!bestAllotment) {
        const branches = ['mechanical', 'civil', 'electrical', 'aerospace', 'industrial'];
        for (const branch of branches) {
            const allotment = findBestAllotment(userRank, category, branch);
            if (allotment) {
                bestAllotment = allotment;
                selectedBranch = getBranchFullName(allotment.branch);
                break;
            }
        }
    }

    // If still no allotment found, show error
    if (!bestAllotment) {
        return res.render('result', {
            error: `Unfortunately, no seat could be allotted based on your rank ${userRank} and category ${categoryFullName}. Your rank does not fall within the cutoff range for the available colleges (Hirasugar Institute of Technology or KLS Gogte Institute of Technology).`,
            allotment: null
        });
    }

    // Return allotment details with all required fields
    res.render('result', {
        error: null,
        allotment: {
            cetNumber: cleanCetNumber,
            name: candidate.name,
            rank: userRank,
            category: categoryFullName,
            courseType: 'Engineering',
            allottedCollege: bestAllotment.collegeName,
            allottedBranch: bestAllotment.branchFull,
            cutoff: bestAllotment.cutoff,
            round: 1,
            status: 'Allotted',
            collegeCode: bestAllotment.collegeCode
        }
    });
});

// College predictor route
app.post('/predict-colleges', (req, res) => {
    const { rank, category, branch } = req.body;
    
    if (!rank || !category || !branch) {
        return res.render('predictor-result', {
            error: 'Please fill all required fields',
            predictions: null,
            rank: null,
            category: null,
            branch: null
        });
    }

    const predictions = predictColleges(parseInt(rank), category, branch);

    res.render('predictor-result', {
        error: null,
        predictions: predictions,
        rank: rank,
        category: category,
        branch: branch
    });
});

// API endpoint for statistics
app.get('/api/statistics', (req, res) => {
    res.json(statistics);
});

// API endpoint for predictions
app.get('/api/predict', (req, res) => {
    const { rank, category, branch } = req.query;
    
    if (!rank || !category || !branch) {
        return res.status(400).json({ error: 'Missing required parameters' });
    }

    const predictions = predictColleges(parseInt(rank), category, branch);
    res.json({ predictions: predictions });
});

// Download allotment letter route
app.get('/download-allotment/:cetNumber', (req, res) => {
    const { cetNumber } = req.params;
    const allotment = allotmentDatabase[cetNumber];

    if (!allotment) {
        return res.status(404).send('Allotment not found');
    }

    res.render('allotment-letter', {
        allotment: {
            ...allotment,
            cetNumber: cetNumber
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`KCET Portal server running on http://localhost:${PORT}`);
    console.log('\n========== TEST CREDENTIALS ==========');
    console.log('\nFor Computer Science (CS) at KLS Gogte Institute:');
    console.log('CET Number: KCET2025001, Rank: 12500, Course: engineering, Category: GM');
    console.log('CET Number: KCET2025002, Rank: 13000, Course: engineering, Category: GMK');
    
    console.log('\nFor Electronics (EC) at KLS Gogte Institute:');
    console.log('CET Number: KCET2025003, Rank: 20000, Course: engineering, Category: GM');
    console.log('CET Number: KCET2025004, Rank: 22000, Course: engineering, Category: 2AG');
    
    console.log('\nFor Computer Science (CS) at Hirasugar Institute:');
    console.log('CET Number: KCET2025005, Rank: 45000, Course: engineering, Category: GM');
    console.log('CET Number: KCET2025006, Rank: 52000, Course: engineering, Category: 2AG');
    
    console.log('\nFor Electronics (EC) at Hirasugar Institute:');
    console.log('CET Number: KCET2025007, Rank: 60000, Course: engineering, Category: GM');
    console.log('CET Number: KCET2025008, Rank: 65000, Course: engineering, Category: 2AG');
    
    console.log('\n======================================');
    console.log('\nAvailable Categories:');
    console.log('GM, GMK, GMR, 1G, 1K, 1R, 2AG, 2AK, 2AR, 2BG, 2BK, 2BR,');
    console.log('3AG, 3AK, 3AR, 3BG, 3BK, 3BR, SCG, SCK, SCR, STG');
    console.log('======================================\n');
});