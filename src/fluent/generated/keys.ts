import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '1b2c0f501f4e47ad8b6d0f43e07c41f4'
                    }
                    'config-emergency': {
                        table: 'x_snc_sla_breach_2_prediction_config'
                        id: 'dce4de0613234e2f836328b286dfb3ec'
                    }
                    'config-notification': {
                        table: 'x_snc_sla_breach_2_prediction_config'
                        id: 'e6e98c5522d24129bb066f3cf5e4ef9f'
                    }
                    'config-standard': {
                        table: 'x_snc_sla_breach_2_prediction_config'
                        id: 'eb3ea7ce68134174b33a2ca5aa2ac69b'
                    }
                    'esc-api': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: '090f500a7bc54f4093025f437771e88b'
                    }
                    'esc-cooling': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: 'ba52ca8a29174480b7b27f91602af5d5'
                    }
                    'esc-db-outage': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: '4c81a0628b874ff4a056af1efae75573'
                    }
                    'esc-email': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: '2b944b62ad2a4818825e43a41e60644d'
                    }
                    'esc-failed': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: '65ee1e549c8047af89456ed575dad3be'
                    }
                    'esc-payment': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: 'b9c93bc4d2a040b5aaba6d9a88dc7e4b'
                    }
                    'esc-priority': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: 'ef619f24416a400298fd63c9138402d6'
                    }
                    'esc-security': {
                        table: 'x_snc_sla_breach_2_breach_escalation'
                        id: '6264963de5db4478b62aed88a1b4d8d7'
                    }
                    'inc-cooling': {
                        table: 'incident'
                        id: '978d4220c4404bbb9bccabf7f97fdb40'
                    }
                    'inc-db-outage': {
                        table: 'incident'
                        id: 'f6ee93f947494a92b6e101bcfc7f8cf7'
                    }
                    'inc-email': {
                        table: 'incident'
                        id: '8bfe7e3c92a0412d9c10adaecbce6319'
                    }
                    'inc-network': {
                        table: 'incident'
                        id: '7dc6db0bd5cc493babd2979d74c07dc7'
                    }
                    'inc-payment': {
                        table: 'incident'
                        id: '74dbad883d5748b0a4bf0c3b0eb0f00e'
                    }
                    'inc-security': {
                        table: 'incident'
                        id: '4f45033a6762414eab0638de03967cd1'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f5c67e73b7474dbdab4be4e54d5bf4b1'
                    }
                    'pred-api': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: '7f211f8220bc408988560c6806a6421f'
                    }
                    'pred-backup': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: 'c72e538cdc2e4a07b8e2a3fc02a48d1c'
                    }
                    'pred-cooling': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: 'b1bedf1aaf38400896c166b9cff0c61e'
                    }
                    'pred-db-outage': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: '69ba02369fed4fbeb4adafebbb146dca'
                    }
                    'pred-email': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: 'b36f7a8cfa3c47bfa7cf0c7db163476e'
                    }
                    'pred-hardware': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: 'ddc6ab9cb3074b54b6f2a3aa6e8581b7'
                    }
                    'pred-network': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: 'd18527ea56d3452da70f1a22928b3e68'
                    }
                    'pred-payment': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: 'fc222ea3bc0e4b4da932c8cdb889bd8d'
                    }
                    'pred-security': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: '2f4e8a8656c74ae0b1440cefefa1f401'
                    }
                    'pred-webapp': {
                        table: 'x_snc_sla_breach_2_breach_prediction'
                        id: '72d7c01ee0e840c99f54cfb848ae0620'
                    }
                    'req-hardware': {
                        table: 'sc_request'
                        id: 'f5d124fbd196418f9e66bab305945fcc'
                    }
                    'sla-breach-dashboard': {
                        table: 'sys_ui_page'
                        id: 'd8608c55e8384d60aabf00d817dce37f'
                    }
                    'sla-breach-predictor': {
                        table: 'sys_script'
                        id: '799cd1b827ec4aa5acee76f11f7243de'
                    }
                    'src_server_sla-breach-predictor_js': {
                        table: 'sys_module'
                        id: 'e1797f39b3f1430aae78d4f77ce6d482'
                    }
                    'x_snc_sla_breach_2/app': {
                        table: 'sys_ux_lib_asset'
                        id: '451979cb55104494a4b877a263af8a12'
                    }
                    'x_snc_sla_breach_2/app.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '196323fb904640e2b22e608fd6ab9aa0'
                    }
                    'x_snc_sla_breach_2/main': {
                        table: 'sys_ux_lib_asset'
                        id: '248798f8b19649ea905b5ba81dead95c'
                        deleted: true
                    }
                    'x_snc_sla_breach_2/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '0c3aa27175c14a4dbfec226e12a61245'
                        deleted: true
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '0240d4dc04104682a88407bd8553f754'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '047892be060b4e01ba00bdb7ca0a1c18'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_type'
                            value: 'time_based'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0733ae92557d4f8fae0e2b319eb1f4ad'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                            value: 'reassignment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c9acf268565433ea871287e2d68d736'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalated_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '10b1d2de661a4b1a91f9dd25b652d797'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                            value: 'critical'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '111ed7f5fcf947fbbe3df368388b806c'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'result'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '114df796b1084347a4d59097ccc9af3d'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'confidence_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '115fe3c164be4b22bde22d454b0e9983'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'predicted_breach_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '120f73d7bf144f78b98975de062659d8'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalated_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '168134479e3a4dc6b0c35dc9bb2d2fb0'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                            value: 'linear'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a0624299b424dff98b55e7c3b2d8d3a'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'medium_risk_threshold'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '216da262948e44edb15ac5d909e96834'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                            value: 'manager_notification'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2297ddb3eae944c4b55fd85422dd4035'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2453f0887f654e12a2cd85e6b08abc2b'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'prediction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '25303cf0161e4a379345e57f2e78bf08'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25432d50ab0b4efea3766f2aedd7855a'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'action_taken'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '284844211e3a43beba641fd069bd2a18'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '289d07cead5f4606b5002545858e6f7e'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c736b37dbfc49fcbc46fc603148926d'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'escalation_triggered'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2f369bc1bc454c67911aa5717a87c92b'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32126eb5b0054921b337c4398033665b'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'prediction_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3736228f73114a0bb130ba05e44fccaf'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3b1fc963c2f940a38685f0a2f5656755'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '402adda343aa40fc923374985d704578'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'confidence_score'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '43715fd27c314a73a420acc9e646aadf'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '43f719a8ce1d4dc2affe852a9b79b7b0'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                            value: 'historical'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '452ca9573df54b11826fc390a4fe2b79'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46a78afe6dc24b5cb28bf06ec495ee9b'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'critical_risk_threshold'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48740278b5cc49cdb84ccfcf9de70c99'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'task_sla'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4c1533ca268543cbb676a6d924194b69'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                            value: 'imminent'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4dfccb249d814ae3b2862090c22c82cd'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'prediction_method'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '520815f3ad364e74b88023200f7f67c4'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'auto_escalation_enabled'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5239df28c66644d2a689ebdae7d38bf5'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalated_to_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52c057b2743547f79a6649b7f29529ef'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'task_sla'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '550872687f104f228589ed621f0eef40'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'task_sla'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5742badbc0374f219a0c4a533ff7a7eb'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '58c7efc17dc846758be8a6b78433b9f2'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59970d2bf55d49d9ad7d694b734624d2'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6070554b3ee24f1e86895f16a611869e'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'high_risk_threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '629a7b8c6bed44a283ef45c53373fa75'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                            value: 'notification'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6566ba083dde41648176adb80e5be5f5'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65bd25f541ea449f83a7cd939a945aff'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '679ad986291e40bd839ebb9e6a0aa1fb'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '687c401261de44d39ce12073e7639f93'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a728897667e406ea2fccb6685973596'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6b3de7a00e5d44449d22145bdc6135a1'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                            value: 'level_1_team_lead'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b7c31e1feee42a39d230e9f3cafd20a'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'escalation_time'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c45504853ac4d3cabd64fc976c4995e'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_type'
                            value: 'threshold_based'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '731a8b48e2c34ac38f82175481204304'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'escalation_delay_minutes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73e5c5764bbf452f9cef56019b8ab944'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7673340ad287421cb0a969dfaa424cb6'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '76bc4c592d2c4d9e96b4c202370c229c'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'escalation_delay_minutes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '780cbf2065a34ddf98db0c8f13f985df'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                            value: 'level_3_director'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7816d520ea4847e28d9adde85389abb6'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '783fcefa91a34299ba6d012cc64f911d'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a2a5c139e9b4a61b9bdeae999974102'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalated_to_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7a445a2ea549438d9a54468742d99daf'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'time_remaining'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7c76c1b9b41443d484a0e2b6addecf0e'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7db6c4a0d8a54991a47895744d8d794c'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'task'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e0eaafedd314d96abe49cf0947055fe'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7ec3b9e70c50450f87a4268a1b3fede6'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '82963873881a4cf98afb4b497d5c051a'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                            value: 'ml_model'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86ad434eb129454d84c1eeb83399df72'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'completed_time'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86d41d7d46ab4bddab8bdce775227e2f'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88f64d63c2c34646be94e030b4bd0969'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'high_risk_threshold'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89ee6f31a979401aa3bbf1383cabdf64'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'completed_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8a35d711ffde42d1a2f2a382d3d6d0ce'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'prediction_method'
                            value: 'linear'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8dd335e62f814ab682556111a3c7e97d'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9235fe78c2664f15830e1c2fa380c522'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'predicted_breach_time'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98c0259a38754e7cb9f1c3c61db11877'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'triggered_time'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9be56964a8ac4ce3b1e91bf681adf121'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'prediction_method'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1b2fc7779e241c2a46629af7d8eeba3'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a319bff4bdf04ef4b6a0a9b329a51ccf'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                            value: 'level_2_manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3b94c24c6744b9da83a4d80c6c49fea'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3f4bea8844d44e6ae4e15ad8977c6b6'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a54f42b8aa274f51aaa02c0e3ea32d9e'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'medium_risk_threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a57513d705e846f0be44553d946eb0ca'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a6a62440bafb4785a0cf1e7546e55a26'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a91d1f860b25458d9a4cfd5cd993e757'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                            value: 'emergency_response'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aaafc0bef8a541b7b1664900b4128501'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ab5788b1382a49f48691eb64833c0189'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                            value: 'priority_increase'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab75bf71b9a54e74a54cae047cd82914'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac65106503204fd1b7acfb7f8f081271'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'escalation_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'acf649088aaf492092162f57756da6ef'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ae28320754554add8badf34fbece9618'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_type'
                            value: 'pattern_based'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'afd611c5c529483380bf482f83edcd1c'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'triggered_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b462944a8317486a8f29aa0e6ffdaf0a'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b55f18935c0c44f8aecacea8bf895ffc'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'escalation_triggered'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b57536bbda684549b5ace2b0a32bd331'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b5cd8fe2601b4d6a8456eef8e1d2fe36'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ba47e7cf278b4ab7b955660e3b6745c1'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                            value: 'failed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb3d2796be59456fba6a8f764471dd7e'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb4c4944c165496f9c0753bcffa34fd9'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'imminent_time_threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bde74686a2ee4a619f0bce3ec1e6f812'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                            value: 'manual'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c084bc6964fc4dbb84eeec0d0dd53104'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'task_sla'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3a00c6defcb49e4ba62f5aae9b870bb'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'current_percentage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c49667350c7d48e194b031f6dc7f545f'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c49b83cfc1bd46e58e0ab3c3c5fec52d'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'action_taken'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c66582f7bd194858b210b1ed43c7a5c7'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c85d101935ec46ff96548d4f9fad0c1e'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'c8b51ab5185e4ce3ab2864b58defcc00'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c9da271269fc4180af57631d0561dbd6'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'prediction_method'
                            value: 'ml_model'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ccf1fe523f194f20a41cdd4d2bae9532'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'time_remaining'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'cdcc5844cad245299302cddc17f2ccc8'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd34b31d7b5e149e69ce196e2e9c60dbb'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'sla_definition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd3be359eb9bd49158289447053af6c76'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'prediction_method'
                            value: 'historical'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd80fb109e2d84628b43e596d5b7d170f'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'current_percentage'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd81c382d604c43ec96f7d88fd2a9d26a'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dace9816113c448b966523d08ec22e5d'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'critical_risk_threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dadcca31df604fba9ec617d08dfabacc'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_level'
                            value: 'level_4_executive'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc13eeede9884d4d9e00b6aa9e9f2078'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e082a9049771405c8744436d431d5acc'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e181872167d94eddabccf1b37cc98400'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'escalation_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e6710b48114745788548bca49ac4eb1d'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'auto_escalation_enabled'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eb6ec81191404a3b807cad3ae2bb5751'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'imminent_time_threshold'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f49da0a848524a52ae909a9d31c7b498'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'breach_risk_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f85e12fd1fc4449ea08417b3b8bdcbed'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'prediction_method'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa579238994643878293e4741cfca441'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'prediction'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fcce3aaa89ab402e9816d92105f0983d'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_prediction'
                            element: 'sla_definition'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fe4a3dd152cd416ab4804a7145093e81'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff5fca8abddf4614997b9b4c6ee6109b'
                        key: {
                            name: 'x_snc_sla_breach_2_breach_escalation'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fff12e2e28f64b50b749c30b81147c6f'
                        key: {
                            name: 'x_snc_sla_breach_2_prediction_config'
                            element: 'rule_name'
                        }
                    },
                ]
            }
        }
    }
}
