// This is the initial file for Shard.
// Initializes all other required files.
//
// Navigate to the "CONST" file under "Shard" to configure hard-coded values.

import './util/string';
import './util/vector';
import './util/block';
import './util/entity';
import './util/item';
import './Shard/CONST';
import './Shard/LANG';
import './Shard/util';
import './Shard/raw_message_parser';

// Classes & their interfaces.
import './Shard/module';
import './Shard/listener';
import './Shard/command';
import './Shard/form';

// Init modules.
import './modules/modules';